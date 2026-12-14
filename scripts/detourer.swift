// Détourage local (Vision, macOS 14+) : swiftc -O scripts/detourer.swift -o /tmp/detourer ; /tmp/detourer entree.png sortie.png
import AppKit
import CoreImage
import Vision

let args = CommandLine.arguments
guard args.count == 3 else {
    FileHandle.standardError.write("usage: detourer <entree> <sortie.png>\n".data(using: .utf8)!)
    exit(2)
}

guard let source = CIImage(contentsOf: URL(fileURLWithPath: args[1])) else {
    FileHandle.standardError.write("image illisible: \(args[1])\n".data(using: .utf8)!)
    exit(1)
}

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(ciImage: source)
do {
    try handler.perform([request])
    guard let result = request.results?.first else {
        FileHandle.standardError.write("aucun sujet détecté\n".data(using: .utf8)!)
        exit(1)
    }
    let buffer = try result.generateMaskedImage(
        ofInstances: result.allInstances,
        from: handler,
        croppedToInstancesExtent: true
    )
    let masked = CIImage(cvPixelBuffer: buffer)
    let context = CIContext()
    guard let space = CGColorSpace(name: CGColorSpace.sRGB) else { exit(1) }
    try context.writePNGRepresentation(
        of: masked,
        to: URL(fileURLWithPath: args[2]),
        format: .RGBA8,
        colorSpace: space
    )
} catch {
    FileHandle.standardError.write("échec: \(error)\n".data(using: .utf8)!)
    exit(1)
}
