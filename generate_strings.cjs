const fs = require('fs');

try {
    const sampleRate = 44100;
    const duration = 15; // 15 seconds loop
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

    // Pentatonic scale frequencies (Hirajoshi-like: A, B, C, E, F)
    const notes = [220.00, 246.94, 261.63, 329.63, 349.23, 440.00, 523.25, 659.25];

    // Pluck events (time in seconds, note index, amplitude)
    const plucks = [
        [0.0, 0, 0.5], [1.5, 3, 0.4], [3.0, 5, 0.4], [4.0, 2, 0.3], [5.5, 6, 0.3],
        [7.0, 3, 0.4], [8.0, 7, 0.5], [10.0, 5, 0.4], [11.5, 2, 0.3], [13.0, 0, 0.4]
    ];

    // Synthesize Karplus-Strong-like plucks + ambient pad
    for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        let sample = 0;

        // Ambient floating pad (fundamental drone)
        sample += Math.sin(2 * Math.PI * 110.0 * t) * 0.1;
        sample += Math.sin(2 * Math.PI * 164.81 * t) * 0.05;

        // Add string plucks
        for (const pluck of plucks) {
            const pTime = pluck[0];
            if (t > pTime) {
                const pDelta = t - pTime;
                const freq = notes[pluck[1]];
                const amp = pluck[2];
                const env = Math.exp(-pDelta * 1.5); // String decay

                // Harmonics to simulate string
                let pluckSample = 0;
                pluckSample += Math.sin(2 * Math.PI * freq * pDelta);
                pluckSample += Math.sin(2 * Math.PI * freq * 2 * pDelta) * 0.5;
                pluckSample += Math.sin(2 * Math.PI * freq * 3 * pDelta) * 0.25;

                // Slight lowpass/damping simulation
                sample += pluckSample * env * amp;
            }
        }

        // Soft clip and scale
        sample = Math.max(-1, Math.min(1, sample)) * 0.5;

        // Write 16-bit PCM
        buffer.writeInt16LE(Math.round(sample * 32767), 44 + i * 2);
    }

    // Ensure directory exists
    if (!fs.existsSync('public/assets')) {
        fs.mkdirSync('public/assets', { recursive: true });
    }

    fs.writeFileSync('public/assets/bgm.wav', buffer);
    console.log('Pentatonic strings loop generated to public/assets/bgm.wav');
} catch (e) {
    console.error("Failed to generate strings loop:", e);
}
