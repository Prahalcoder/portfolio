const fs = require('fs');

try {
    const sampleRate = 44100;
    const duration = 2; // seconds
    const numSamples = sampleRate * duration;
    const buffer = Buffer.alloc(44 + numSamples * 2);

    // WAV Header
    buffer.write('RIFF', 0);
    buffer.writeUInt32LE(36 + numSamples * 2, 4);
    buffer.write('WAVE', 8);
    buffer.write('fmt ', 12);
    buffer.writeUInt32LE(16, 16);
    buffer.writeUInt16LE(1, 20); // PCM format
    buffer.writeUInt16LE(1, 22); // Mono
    buffer.writeUInt32LE(sampleRate, 24);
    buffer.writeUInt32LE(sampleRate * 2, 28); // Byte rate
    buffer.writeUInt16LE(2, 32); // Block align
    buffer.writeUInt16LE(16, 34); // Bits per sample
    buffer.write('data', 36);
    buffer.writeUInt32LE(numSamples * 2, 40);

    // Generate synthesized chime (exponentially decaying sine wave)
    for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        const env = Math.exp(-t * 3.5); // Fast decay like a chime
        const freq = 880 * Math.exp(-t * 1.5); // Pitch bend down
        const sample = Math.sin(2 * Math.PI * freq * t) * env * 32767 * 0.3; // 30% volume
        buffer.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(sample))), 44 + i * 2);
    }

    // Ensure directory exists
    if (!fs.existsSync('public/assets')) {
        fs.mkdirSync('public/assets', { recursive: true });
    }

    fs.writeFileSync('public/assets/entry.wav', buffer);
    console.log('Chime successfully generated to public/assets/entry.wav');
} catch (e) {
    console.error("Failed to generate chime:", e);
}
