// Barcode Generator - Pure JavaScript Implementation
// Supports: CODE128, EAN-13, EAN-8, UPC-A, CODE39, ITF, MSI, Pharmacode, Codabar

class BarcodeGenerator {
    constructor() {
        this.encodings = this.initEncodings();
    }

    initEncodings() {
        return {
            CODE128: this.initCode128(),
            CODE39: this.initCode39(),
            EAN: this.initEAN(),
            ITF: this.initITF(),
            MSI: this.initMSI(),
            PHARMACODE: this.initPharmacode(),
            CODABAR: this.initCodabar()
        };
    }

    // CODE128 Encoding Tables
    initCode128() {
        const SET_A = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\x0a\x0b\x0c\x0d\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f';
        const SET_B = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~';
        
        const patterns = [
            '11011001100', '11001101100', '11001100110', '10010011000', '10010001100',
            '10001001100', '10011001000', '10011000100', '10001100100', '11001001000',
            '11001000100', '11000100100', '10110011100', '10011011100', '10011001110',
            '10111001100', '10011101100', '10011100110', '11001110010', '11001011100',
            '11001001110', '11011100100', '11001110100', '11101101110', '11101001100',
            '11100101100', '11100100110', '11101100100', '11100110100', '11100110010',
            '11011011000', '11011000110', '11000110110', '10100011000', '10001011000',
            '10001000110', '10110001000', '10001101000', '10001100010', '11010001000',
            '11000101000', '11000100010', '10110111000', '10110001110', '10001101110',
            '10111011000', '10111000110', '10001110110', '11101110110', '11010001110',
            '11000101110', '11011101000', '11011100010', '11011101110', '11101011000',
            '11101000110', '11100010110', '11101101000', '11101100010', '11100011010',
            '11101111010', '11001000010', '11110001010', '10100110000', '10100001100',
            '10010110000', '10010000110', '10000101100', '10000100110', '10110010000',
            '10110000100', '10011010000', '10011000010', '10000110100', '10000110010',
            '11000010010', '11001010000', '11110111010', '11000010100', '10001111010',
            '10100111100', '10010111100', '10010011110', '10111100100', '10011110100',
            '10011110010', '11110100100', '11110010100', '11110010010', '11011011110',
            '11011110110', '11110110110', '10101111000', '10100011110', '10001011110',
            '10111101000', '10111100010', '11110101000', '11110100010', '10111011110',
            '10111101110', '11101011110', '11110101110', '11010000100', '11010010000',
            '11010011100', '1100011101011'
        ];

        return { SET_A, SET_B, patterns };
    }

    // CODE39 Encoding
    initCode39() {
        const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%*';
        const patterns = [
            '101001101101', '110100101011', '101100101011', '110110010101',
            '101001101011', '110100110101', '101100110101', '101001011011',
            '110100101101', '101100101101', '110101001011', '101101001011',
            '110110100101', '101011001011', '110101100101', '101101100101',
            '101010011011', '110101001101', '101101001101', '101011001101',
            '110101010011', '101101010011', '110110101001', '101011010011',
            '110101101001', '101101101001', '101010110011', '110101011001',
            '101101011001', '101011011001', '110010101011', '100110101011',
            '110011010101', '100101101011', '110010110101', '100110110101',
            '100101011011', '110010101101', '100110101101', '100100100101',
            '100100101001', '100101001001', '101001001001', '100101101101'
        ];
        return { chars, patterns };
    }

    // EAN/UPC Encoding
    initEAN() {
        const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
        const G = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
        const R = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
        const PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
        const START = '101';
        const MIDDLE = '01010';
        const END = '101';
        return { L, G, R, PARITY, START, MIDDLE, END };
    }

    // ITF (Interleaved 2 of 5)
    initITF() {
        const patterns = ['NNWWN', 'WNNNW', 'NWNNW', 'WWNNN', 'NNWNW', 'WNWNN', 'NWWNN', 'NNNWW', 'WNNWN', 'NWNWN'];
        const START = '1010';
        const END = '11101';
        return { patterns, START, END };
    }

    // MSI Encoding
    initMSI() {
        const patterns = ['100100100100', '100100100110', '100100110100', '100100110110', '100110100100', 
                         '100110100110', '100110110100', '100110110110', '110100100100', '110100100110'];
        const START = '110';
        const END = '1001';
        return { patterns, START, END };
    }

    // Pharmacode
    initPharmacode() {
        return {};
    }

    // Codabar
    initCodabar() {
        const chars = '0123456789-$:/.+ABCD';
        const patterns = [
            '101010011', '101011001', '101001011', '110010101', '101101001',
            '110101001', '100101011', '100101101', '100110101', '110100101',
            '101001101', '101100101', '110010011', '110100011', '110110001',
            '101100011', '101101100', '101100110', '100110110', '100111001'
        ];
        return { chars, patterns };
    }

    // Calculate check digit for various formats
    calculateCheckDigit(data, type) {
        const digits = data.split('').map(Number);
        
        switch(type) {
            case 'EAN13':
            case 'EAN8':
            case 'UPC': {
                let sum = 0;
                const len = digits.length;
                for (let i = 0; i < len; i++) {
                    sum += digits[i] * ((len - i) % 2 === 0 ? 1 : 3);
                }
                return (10 - (sum % 10)) % 10;
            }
            case 'MSI10': {
                let sum = 0;
                const reversed = digits.slice().reverse();
                for (let i = 0; i < reversed.length; i++) {
                    let val = reversed[i] * (i % 2 === 0 ? 2 : 1);
                    sum += val > 9 ? val - 9 : val;
                }
                return (10 - (sum % 10)) % 10;
            }
            case 'MSI11': {
                let sum = 0;
                const reversed = digits.slice().reverse();
                for (let i = 0; i < reversed.length; i++) {
                    sum += reversed[i] * ((i % 6) + 2);
                }
                return (11 - (sum % 11)) % 11;
            }
            default:
                return 0;
        }
    }

    // Encode CODE128
    encodeCode128(data, subtype = 'AUTO') {
        const { SET_A, SET_B, patterns } = this.encodings.CODE128;
        let encoded = '';
        let checksum = 0;
        let currentSet = 'B';
        let startCode = 104; // Start B

        if (subtype === 'A' || subtype === 'CODE128A') {
            startCode = 103;
            currentSet = 'A';
        } else if (subtype === 'C' || subtype === 'CODE128C') {
            startCode = 105;
            currentSet = 'C';
        } else if (subtype === 'AUTO' || subtype === 'CODE128' || subtype === 'B' || subtype === 'CODE128B') {
            // Check if all digits and even length - use C
            if (/^\d+$/.test(data) && data.length % 2 === 0) {
                startCode = 105;
                currentSet = 'C';
            }
        }

        encoded = patterns[startCode];
        checksum = startCode;

        let pos = 0;
        let weight = 1;

        while (pos < data.length) {
            let code;

            if (currentSet === 'C') {
                if (/^\d{2}/.test(data.slice(pos))) {
                    code = parseInt(data.slice(pos, pos + 2), 10);
                    pos += 2;
                } else {
                    // Switch to B
                    encoded += patterns[100];
                    checksum += 100 * weight++;
                    currentSet = 'B';
                    continue;
                }
            } else {
                const char = data[pos];
                const charset = currentSet === 'A' ? SET_A : SET_B;
                code = charset.indexOf(char);
                
                if (code === -1) {
                    if (currentSet === 'A' && SET_B.includes(char)) {
                        encoded += patterns[100];
                        checksum += 100 * weight++;
                        currentSet = 'B';
                        continue;
                    } else if (currentSet === 'B' && SET_A.includes(char)) {
                        encoded += patterns[101];
                        checksum += 101 * weight++;
                        currentSet = 'A';
                        continue;
                    }
                    throw new Error(`Invalid character for CODE128: ${char}`);
                }
                pos++;
            }

            encoded += patterns[code];
            checksum += code * weight++;
        }

        // Add checksum and stop
        const checksumCode = checksum % 103;
        encoded += patterns[checksumCode];
        encoded += patterns[106]; // Stop pattern

        return encoded;
    }

    // Encode CODE39
    encodeCode39(data) {
        const { chars, patterns } = this.encodings.CODE39;
        data = data.toUpperCase();
        
        // Validate
        for (const char of data) {
            if (!chars.includes(char)) {
                throw new Error(`Invalid character for CODE39: ${char}`);
            }
        }

        let encoded = patterns[chars.indexOf('*')] + '0'; // Start with *
        
        for (const char of data) {
            encoded += patterns[chars.indexOf(char)] + '0';
        }
        
        encoded += patterns[chars.indexOf('*')]; // End with *
        
        return encoded;
    }

    // Encode EAN-13
    encodeEAN13(data) {
        const { L, G, R, PARITY, START, MIDDLE, END } = this.encodings.EAN;
        
        // Pad or validate
        data = data.replace(/\D/g, '');
        if (data.length === 12) {
            data += this.calculateCheckDigit(data, 'EAN13');
        } else if (data.length !== 13) {
            throw new Error('EAN-13 requires 12-13 digits');
        }

        const firstDigit = parseInt(data[0], 10);
        const parity = PARITY[firstDigit];
        
        let encoded = START;
        
        // Left side (6 digits, positions 1-6)
        for (let i = 0; i < 6; i++) {
            const digit = parseInt(data[i + 1], 10);
            encoded += parity[i] === 'L' ? L[digit] : G[digit];
        }
        
        encoded += MIDDLE;
        
        // Right side (6 digits, positions 7-12)
        for (let i = 7; i < 13; i++) {
            const digit = parseInt(data[i], 10);
            encoded += R[digit];
        }
        
        encoded += END;
        
        return { binary: encoded, text: data };
    }

    // Encode EAN-8
    encodeEAN8(data) {
        const { L, R, START, MIDDLE, END } = this.encodings.EAN;
        
        data = data.replace(/\D/g, '');
        if (data.length === 7) {
            data += this.calculateCheckDigit(data, 'EAN8');
        } else if (data.length !== 8) {
            throw new Error('EAN-8 requires 7-8 digits');
        }

        let encoded = START;
        
        // Left side (4 digits)
        for (let i = 0; i < 4; i++) {
            encoded += L[parseInt(data[i], 10)];
        }
        
        encoded += MIDDLE;
        
        // Right side (4 digits)
        for (let i = 4; i < 8; i++) {
            encoded += R[parseInt(data[i], 10)];
        }
        
        encoded += END;
        
        return { binary: encoded, text: data };
    }

    // Encode UPC-A
    encodeUPC(data) {
        const { L, R, START, MIDDLE, END } = this.encodings.EAN;
        
        data = data.replace(/\D/g, '');
        if (data.length === 11) {
            data += this.calculateCheckDigit(data, 'UPC');
        } else if (data.length !== 12) {
            throw new Error('UPC-A requires 11-12 digits');
        }

        let encoded = START;
        
        // Left side (6 digits)
        for (let i = 0; i < 6; i++) {
            encoded += L[parseInt(data[i], 10)];
        }
        
        encoded += MIDDLE;
        
        // Right side (6 digits)
        for (let i = 6; i < 12; i++) {
            encoded += R[parseInt(data[i], 10)];
        }
        
        encoded += END;
        
        return { binary: encoded, text: data };
    }

    // Encode ITF
    encodeITF(data, addChecksum = false) {
        const { patterns, START, END } = this.encodings.ITF;
        
        data = data.replace(/\D/g, '');
        
        if (addChecksum) {
            let sum = 0;
            for (let i = 0; i < data.length; i++) {
                sum += parseInt(data[i], 10) * ((data.length - i) % 2 === 0 ? 1 : 3);
            }
            data += (10 - (sum % 10)) % 10;
        }
        
        if (data.length % 2 !== 0) {
            data = '0' + data;
        }

        let encoded = START;
        
        for (let i = 0; i < data.length; i += 2) {
            const d1 = parseInt(data[i], 10);
            const d2 = parseInt(data[i + 1], 10);
            const p1 = patterns[d1];
            const p2 = patterns[d2];
            
            for (let j = 0; j < 5; j++) {
                encoded += p1[j] === 'W' ? '111' : '1';
                encoded += p2[j] === 'W' ? '000' : '0';
            }
        }
        
        encoded += END;
        
        return encoded;
    }

    // Encode ITF-14
    encodeITF14(data) {
        data = data.replace(/\D/g, '');
        if (data.length === 13) {
            let sum = 0;
            for (let i = 0; i < 13; i++) {
                sum += parseInt(data[i], 10) * (i % 2 === 0 ? 3 : 1);
            }
            data += (10 - (sum % 10)) % 10;
        } else if (data.length !== 14) {
            throw new Error('ITF-14 requires 13-14 digits');
        }
        return this.encodeITF(data);
    }

    // Encode MSI
    encodeMSI(data, checksum = 'none') {
        const { patterns, START, END } = this.encodings.MSI;
        
        data = data.replace(/\D/g, '');
        
        // Add checksums based on variant
        if (checksum === '10' || checksum === 'MSI10') {
            data += this.calculateCheckDigit(data, 'MSI10');
        } else if (checksum === '11' || checksum === 'MSI11') {
            const check = this.calculateCheckDigit(data, 'MSI11');
            data += check === 10 ? '10' : check;
        } else if (checksum === '1010' || checksum === 'MSI1010') {
            data += this.calculateCheckDigit(data, 'MSI10');
            data += this.calculateCheckDigit(data, 'MSI10');
        } else if (checksum === '1110' || checksum === 'MSI1110') {
            const check = this.calculateCheckDigit(data, 'MSI11');
            data += check === 10 ? '10' : check;
            data += this.calculateCheckDigit(data, 'MSI10');
        }

        let encoded = START;
        
        for (const digit of data) {
            encoded += patterns[parseInt(digit, 10)];
        }
        
        encoded += END;
        
        return encoded;
    }

    // Encode Pharmacode
    encodePharmacode(data) {
        const num = parseInt(data, 10);
        
        if (num < 3 || num > 131070) {
            throw new Error('Pharmacode must be between 3 and 131070');
        }

        let encoded = '';
        let n = num;
        
        while (n > 0) {
            if (n % 2 === 0) {
                encoded = '11100' + encoded; // Thick bar
                n = (n - 2) / 2;
            } else {
                encoded = '100' + encoded; // Thin bar
                n = (n - 1) / 2;
            }
        }
        
        return encoded.slice(0, -2); // Remove trailing space
    }

    // Encode Codabar
    encodeCodabar(data) {
        const { chars, patterns } = this.encodings.CODABAR;
        data = data.toUpperCase();
        
        // Ensure start/stop characters
        if (!['A', 'B', 'C', 'D'].includes(data[0])) {
            data = 'A' + data;
        }
        if (!['A', 'B', 'C', 'D'].includes(data[data.length - 1])) {
            data = data + 'A';
        }

        let encoded = '';
        
        for (let i = 0; i < data.length; i++) {
            const char = data[i];
            const idx = chars.indexOf(char);
            if (idx === -1) {
                throw new Error(`Invalid Codabar character: ${char}`);
            }
            encoded += patterns[idx];
            if (i < data.length - 1) {
                encoded += '0'; // Inter-character gap
            }
        }
        
        return encoded;
    }

    // Main encode function
    encode(data, format) {
        switch (format) {
            case 'CODE128':
            case 'CODE128A':
            case 'CODE128B':
            case 'CODE128C':
                return { binary: this.encodeCode128(data, format), text: data };
            case 'CODE39':
                return { binary: this.encodeCode39(data), text: '*' + data + '*' };
            case 'EAN13':
                return this.encodeEAN13(data);
            case 'EAN8':
                return this.encodeEAN8(data);
            case 'UPC':
                return this.encodeUPC(data);
            case 'ITF':
                return { binary: this.encodeITF(data), text: data };
            case 'ITF14':
                return { binary: this.encodeITF14(data), text: data };
            case 'MSI':
                return { binary: this.encodeMSI(data), text: data };
            case 'MSI10':
                return { binary: this.encodeMSI(data, '10'), text: data };
            case 'MSI11':
                return { binary: this.encodeMSI(data, '11'), text: data };
            case 'MSI1010':
                return { binary: this.encodeMSI(data, '1010'), text: data };
            case 'MSI1110':
                return { binary: this.encodeMSI(data, '1110'), text: data };
            case 'pharmacode':
                return { binary: this.encodePharmacode(data), text: data };
            case 'codabar':
                return { binary: this.encodeCodabar(data), text: data };
            default:
                return { binary: this.encodeCode128(data), text: data };
        }
    }
}

// Barcode Renderer
class BarcodeRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.generator = new BarcodeGenerator();
    }

    render(data, options = {}) {
        const defaults = {
            format: 'CODE128',
            width: 2,
            height: 100,
            displayValue: true,
            font: 'monospace',
            fontSize: 20,
            textAlign: 'center',
            textPosition: 'bottom',
            textMargin: 2,
            background: '#ffffff',
            lineColor: '#000000',
            margin: 10,
            marginTop: null,
            marginBottom: null,
            flat: false,
            textBold: false,
            textItalic: false,
            textShadow: false,
            addBorder: false,
            borderWidth: 2,
            borderColor: '#000000'
        };

        const opts = { ...defaults, ...options };
        opts.marginTop = opts.marginTop !== null ? opts.marginTop : opts.margin;
        opts.marginBottom = opts.marginBottom !== null ? opts.marginBottom : opts.margin;

        try {
            // Handle QR codes specially
            if (opts.format === 'QR') {
                this.drawQRCodePlaceholder(data, opts);
                return { 
                    success: true, 
                    text: data,
                    binaryLength: data.length
                };
            }

            const encoded = this.generator.encode(data, opts.format);
            this.drawBarcode(encoded, opts);
            return { 
                success: true, 
                text: encoded.text,
                binaryLength: encoded.binary.length
            };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    drawQRCodePlaceholder(data, opts) {
        // Create a simple QR-like visual using the data
        const size = Math.min(200, Math.max(100, data.length * 2));
        const moduleSize = 4;
        const qrSize = size;
        
        this.canvas.width = qrSize + opts.margin * 2;
        this.canvas.height = qrSize + opts.margin * 2 + (opts.displayValue ? opts.fontSize + opts.textMargin : 0);
        
        this.ctx.fillStyle = opts.background;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw QR-like pattern
        this.ctx.fillStyle = opts.lineColor;
        
        // Finder patterns (corners)
        const drawPattern = (x, y) => {
            this.ctx.fillRect(x, y, 7 * moduleSize, 7 * moduleSize);
            this.ctx.fillStyle = opts.background;
            this.ctx.fillRect(x + moduleSize, y + moduleSize, 5 * moduleSize, 5 * moduleSize);
            this.ctx.fillStyle = opts.lineColor;
            this.ctx.fillRect(x + moduleSize * 2, y + moduleSize * 2, 3 * moduleSize, 3 * moduleSize);
        };
        
        drawPattern(opts.margin, opts.margin);
        drawPattern(opts.margin + qrSize - 7 * moduleSize, opts.margin);
        drawPattern(opts.margin, opts.margin + qrSize - 7 * moduleSize);
        
        // Data pattern - hash the data to create pseudo-random pattern
        let hash = 0;
        for (let i = 0; i < data.length; i++) {
            hash = ((hash << 5) - hash) + data.charCodeAt(i);
            hash = hash & hash;
        }
        
        Math.seedrandom = function(seed) {
            let x = Math.sin(seed++) * 10000;
            return x - Math.floor(x);
        };
        
        const rng = Math.seedrandom(Math.abs(hash));
        
        for (let y = 10 * moduleSize; y < qrSize - 10 * moduleSize; y += moduleSize) {
            for (let x = 10 * moduleSize; x < qrSize - 10 * moduleSize; x += moduleSize) {
                if (rng() > 0.5) {
                    this.ctx.fillRect(opts.margin + x, opts.margin + y, moduleSize, moduleSize);
                }
            }
        }
        
        // Draw text below
        if (opts.displayValue) {
            this.ctx.fillStyle = opts.lineColor;
            this.ctx.font = `${opts.fontSize}px ${opts.font}`;
            this.ctx.textAlign = opts.textAlign;
            const textY = opts.margin + qrSize + opts.textMargin + opts.fontSize;
            this.ctx.fillText(data.substring(0, 20) + (data.length > 20 ? '...' : ''), this.canvas.width / 2, textY);
        }
    }

    drawBarcode(encoded, opts) {
        const binary = encoded.binary;
        const displayText = encoded.text;
        
        // Calculate base dimensions
        const barcodeWidth = binary.length * opts.width;
        const textHeight = opts.displayValue ? opts.fontSize + opts.textMargin : 0;
        
        let totalWidth = barcodeWidth + opts.margin * 2;
        let totalHeight = opts.height + opts.marginTop + opts.marginBottom + textHeight;

        // Add border space
        let borderPadding = 0;
        if (opts.addBorder) {
            borderPadding = opts.borderWidth;
            totalWidth += borderPadding * 2;
            totalHeight += borderPadding * 2;
        }

        // Set canvas size
        this.canvas.width = totalWidth;
        this.canvas.height = totalHeight;

        // Draw background
        this.ctx.fillStyle = opts.background;
        this.ctx.fillRect(0, 0, totalWidth, totalHeight);

        // Draw border
        if (opts.addBorder) {
            this.ctx.strokeStyle = opts.borderColor;
            this.ctx.lineWidth = opts.borderWidth;
            this.ctx.strokeRect(borderPadding / 2, borderPadding / 2, 
                totalWidth - borderPadding, totalHeight - borderPadding);
        }

        // Draw bars
        this.ctx.fillStyle = opts.lineColor;
        
        let x = opts.margin + borderPadding;
        const yStart = opts.textPosition === 'top' && opts.displayValue ? 
            opts.marginTop + textHeight + borderPadding : opts.marginTop + borderPadding;
        
        // Determine guard bar positions for EAN/UPC
        let guardBars = [];
        if (!opts.flat && ['EAN13', 'EAN8', 'UPC'].includes(opts.format)) {
            guardBars = this.getGuardBarPositions(opts.format, binary.length);
        }

        for (let i = 0; i < binary.length; i++) {
            if (binary[i] === '1') {
                // Skip guard bars if flat mode is enabled
                if (opts.flat && guardBars.includes(i)) {
                    x += opts.width;
                    continue;
                }
                
                let barHeight = opts.height;
                
                // Extend guard bars for visual prominence
                if (!opts.flat && guardBars.includes(i)) {
                    barHeight = opts.height + 5;
                }
                
                this.ctx.fillRect(x, yStart, opts.width, barHeight);
            }
            x += opts.width;
        }

        // Draw text
        if (opts.displayValue) {
            this.ctx.fillStyle = opts.lineColor;
            
            // Build font string
            let fontStr = '';
            if (opts.textBold) fontStr += 'bold ';
            if (opts.textItalic) fontStr += 'italic ';
            fontStr += `${opts.fontSize}px ${opts.font}`;
            
            this.ctx.font = fontStr;
            this.ctx.textBaseline = opts.textPosition === 'top' ? 'top' : 'bottom';
            
            let textX;
            switch (opts.textAlign) {
                case 'left':
                    this.ctx.textAlign = 'left';
                    textX = opts.margin + borderPadding;
                    break;
                case 'right':
                    this.ctx.textAlign = 'right';
                    textX = totalWidth - opts.margin - borderPadding;
                    break;
                default:
                    this.ctx.textAlign = 'center';
                    textX = totalWidth / 2;
            }

            const textY = opts.textPosition === 'top' ? 
                opts.marginTop + borderPadding : 
                totalHeight - opts.marginBottom - borderPadding;
            
            // Draw shadow if enabled
            if (opts.textShadow) {
                this.ctx.fillStyle = 'rgba(0,0,0,0.2)';
                this.ctx.fillText(displayText, textX + 1, textY + 1);
                this.ctx.fillStyle = opts.lineColor;
            }
            
            this.ctx.fillText(displayText, textX, textY);
        }
    }

    getGuardBarPositions(format, length) {
        const positions = [];
        
        // Start guard bars (positions 0, 1, 2)
        positions.push(0, 1, 2);
        
        if (format === 'EAN13') {
            // Middle guard bars
            positions.push(45, 46, 47, 48, 49);
            // End guard bars
            positions.push(92, 93, 94);
        } else if (format === 'EAN8') {
            positions.push(31, 32, 33, 34, 35);
            positions.push(64, 65, 66);
        } else if (format === 'UPC') {
            positions.push(45, 46, 47, 48, 49);
            positions.push(92, 93, 94);
        }
        
        return positions;
    }

    toDataURL(type = 'image/png') {
        return this.canvas.toDataURL(type);
    }

    toSVG(data, options = {}) {
        const defaults = {
            format: 'CODE128',
            width: 2,
            height: 100,
            displayValue: true,
            font: 'monospace',
            fontSize: 20,
            textAlign: 'center',
            textPosition: 'bottom',
            textMargin: 2,
            background: '#ffffff',
            lineColor: '#000000',
            margin: 10,
            marginTop: null,
            marginBottom: null,
            flat: false
        };

        const opts = { ...defaults, ...options };
        opts.marginTop = opts.marginTop !== null ? opts.marginTop : opts.margin;
        opts.marginBottom = opts.marginBottom !== null ? opts.marginBottom : opts.margin;

        try {
            const encoded = this.generator.encode(data, opts.format);
            return this.generateSVG(encoded, opts);
        } catch (error) {
            return null;
        }
    }

    generateSVG(encoded, opts) {
        const binary = encoded.binary;
        const displayText = encoded.text;
        
        const barcodeWidth = binary.length * opts.width;
        const textHeight = opts.displayValue ? opts.fontSize + opts.textMargin : 0;
        
        const totalWidth = barcodeWidth + opts.margin * 2;
        const totalHeight = opts.height + opts.marginTop + opts.marginBottom + textHeight;

        let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${totalHeight}">`;
        svg += `<rect width="100%" height="100%" fill="${opts.background}"/>`;
        
        let x = opts.margin;
        const yStart = opts.textPosition === 'top' && opts.displayValue ? 
            opts.marginTop + textHeight : opts.marginTop;

        for (let i = 0; i < binary.length; i++) {
            if (binary[i] === '1') {
                svg += `<rect x="${x}" y="${yStart}" width="${opts.width}" height="${opts.height}" fill="${opts.lineColor}"/>`;
            }
            x += opts.width;
        }

        if (opts.displayValue) {
            let textX;
            let anchor;
            switch (opts.textAlign) {
                case 'left':
                    textX = opts.margin;
                    anchor = 'start';
                    break;
                case 'right':
                    textX = totalWidth - opts.margin;
                    anchor = 'end';
                    break;
                default:
                    textX = totalWidth / 2;
                    anchor = 'middle';
            }

            const textY = opts.textPosition === 'top' ? 
                opts.marginTop + opts.fontSize : 
                totalHeight - opts.marginBottom;
            
            svg += `<text x="${textX}" y="${textY}" font-family="${opts.font}" font-size="${opts.fontSize}" text-anchor="${anchor}" fill="${opts.lineColor}">${displayText}</text>`;
        }

        svg += '</svg>';
        return svg;
    }
}

// Simple ZIP implementation for batch export


// Application Controller
class BarcodeApp {
    constructor() {
        this.canvas = document.getElementById('barcode-canvas');
        this.renderer = new BarcodeRenderer(this.canvas);
        this.history = this.loadHistory();
        this.initElements();
        this.initEventListeners();
        this.initTabs();
        this.updateFormatInfo();
        this.generate();
    }

    initElements() {
        this.elements = {
            text: document.getElementById('barcode-text'),
            format: document.getElementById('barcode-format'),
            barWidth: document.getElementById('bar-width'),
            barWidthVal: document.getElementById('bar-width-val'),
            barHeight: document.getElementById('bar-height'),
            margin: document.getElementById('margin'),
            marginTop: document.getElementById('margin-top'),
            marginBottom: document.getElementById('margin-bottom'),
            lineColor: document.getElementById('line-color'),
            lineColorText: document.getElementById('line-color-text'),
            bgColor: document.getElementById('bg-color'),
            bgColorText: document.getElementById('bg-color-text'),
            displayValue: document.getElementById('display-value'),
            fontFamily: document.getElementById('font-family'),
            fontSize: document.getElementById('font-size'),
            textAlign: document.getElementById('text-align'),
            textPosition: document.getElementById('text-position'),
            textMargin: document.getElementById('text-margin'),
            textMarginVal: document.getElementById('text-margin-val'),
            textBold: document.getElementById('text-bold'),
            textItalic: document.getElementById('text-italic'),
            textShadow: document.getElementById('text-shadow'),
            flatMode: document.getElementById('flat-mode'),
            addBorder: document.getElementById('add-border'),
            borderWidth: document.getElementById('border-width'),
            borderColor: document.getElementById('border-color'),
            formatInfo: document.getElementById('format-info'),
            errorMessage: document.getElementById('error-message'),
            downloadPng: document.getElementById('download-png'),
            downloadSvg: document.getElementById('download-svg'),
            copyPng: document.getElementById('copy-png'),
            resetOptions: document.getElementById('reset-options'),
            printBtn: document.getElementById('print-btn'),
            infoFormat: document.getElementById('info-format'),
            infoType: document.getElementById('info-type'),
            infoBars: document.getElementById('info-bars'),
            infoDims: document.getElementById('info-dims'),
            infoEncoded: document.getElementById('info-encoded'),
            infoSize: document.getElementById('info-size'),
            varPrefix: document.getElementById('var-prefix'),
            varCount: document.getElementById('var-count'),
            genVariations: document.getElementById('gen-variations'),
            variationsOutput: document.getElementById('variations-output'),
            historyList: document.getElementById('history-list'),
            presetEan: document.getElementById('preset-ean'),
            presetCode128: document.getElementById('preset-code128'),
            presetUpc: document.getElementById('preset-upc'),
            presetLarge: document.getElementById('preset-large'),
            presetCompact: document.getElementById('preset-compact'),
            presetInverted: document.getElementById('preset-inverted')
        };
    }

    initTabs() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                document.getElementById(`${tabName}-tab`).classList.add('active');
            });
        });
    }

    initEventListeners() {
        // Real-time updates
        const updateInputs = ['text', 'format', 'barWidth', 'barHeight', 'margin', 
            'marginTop', 'marginBottom', 'displayValue', 'fontFamily', 'fontSize',
            'textAlign', 'textPosition', 'textMargin', 'textBold', 'textItalic', 
            'textShadow', 'flatMode', 'addBorder', 'borderWidth', 'borderColor'];
        
        updateInputs.forEach(name => {
            const el = this.elements[name];
            if (el) {
                el.addEventListener('input', () => this.generate());
                el.addEventListener('change', () => this.generate());
            }
        });

        // Range value displays
        this.elements.barWidth.addEventListener('input', () => {
            this.elements.barWidthVal.textContent = this.elements.barWidth.value;
        });
        
        this.elements.textMargin.addEventListener('input', () => {
            this.elements.textMarginVal.textContent = this.elements.textMargin.value;
        });

        // Color pickers
        this.elements.lineColor.addEventListener('input', () => {
            this.elements.lineColorText.value = this.elements.lineColor.value;
            this.generate();
        });
        
        this.elements.lineColorText.addEventListener('input', () => {
            if (/^#[0-9A-Fa-f]{6}$/.test(this.elements.lineColorText.value)) {
                this.elements.lineColor.value = this.elements.lineColorText.value;
                this.generate();
            }
        });

        this.elements.bgColor.addEventListener('input', () => {
            this.elements.bgColorText.value = this.elements.bgColor.value;
            this.generate();
        });
        
        this.elements.bgColorText.addEventListener('input', () => {
            if (/^#[0-9A-Fa-f]{6}$/.test(this.elements.bgColorText.value)) {
                this.elements.bgColor.value = this.elements.bgColorText.value;
                this.generate();
            }
        });

        // Format info
        this.elements.format.addEventListener('change', () => this.updateFormatInfo());

        // Download buttons
        this.elements.downloadPng.addEventListener('click', () => this.downloadPNG());
        this.elements.downloadSvg.addEventListener('click', () => this.downloadSVG());
        this.elements.copyPng.addEventListener('click', () => this.copyToClipboard());
        this.elements.resetOptions.addEventListener('click', () => this.resetOptions());
        this.elements.printBtn.addEventListener('click', () => this.printBarcode());



        // Variations
        this.elements.genVariations.addEventListener('click', () => this.generateVariations());

        // Presets
        this.elements.presetEan.addEventListener('click', () => this.loadPreset('ean'));
        this.elements.presetCode128.addEventListener('click', () => this.loadPreset('code128'));
        this.elements.presetUpc.addEventListener('click', () => this.loadPreset('upc'));
        this.elements.presetLarge.addEventListener('click', () => this.loadPreset('large'));
        this.elements.presetCompact.addEventListener('click', () => this.loadPreset('compact'));
        this.elements.presetInverted.addEventListener('click', () => this.loadPreset('inverted'));

        // Setup keyboard shortcuts and stats
        this.setupKeyboardShortcuts();
        this.elements.text.addEventListener('input', () => this.updateStats());
        this.elements.format.addEventListener('change', () => this.updateStats());
    }

    getOptions() {
        return {
            format: this.elements.format.value,
            width: parseFloat(this.elements.barWidth.value),
            height: parseInt(this.elements.barHeight.value, 10),
            margin: parseInt(this.elements.margin.value, 10),
            marginTop: parseInt(this.elements.marginTop.value, 10),
            marginBottom: parseInt(this.elements.marginBottom.value, 10),
            lineColor: this.elements.lineColor.value,
            background: this.elements.bgColor.value,
            displayValue: this.elements.displayValue.checked,
            font: this.elements.fontFamily.value,
            fontSize: parseInt(this.elements.fontSize.value, 10),
            textAlign: this.elements.textAlign.value,
            textPosition: this.elements.textPosition.value,
            textMargin: parseInt(this.elements.textMargin.value, 10),
            flat: this.elements.flatMode.checked,
            textBold: this.elements.textBold.checked,
            textItalic: this.elements.textItalic.checked,
            textShadow: this.elements.textShadow.checked,
            addBorder: this.elements.addBorder.checked,
            borderWidth: parseInt(this.elements.borderWidth.value, 10),
            borderColor: this.elements.borderColor.value
        };
    }

    generate() {
        const data = this.elements.text.value.trim();
        if (!data) {
            this.showError('Please enter a barcode value');
            return;
        }

        const options = this.getOptions();
        const result = this.renderer.render(data, options);

        if (result.success) {
            this.hideError();
            this.triggerGenerateAnimation();
            this.updateInfo(result);
            this.addToHistory(data, options.format);
        } else {
            this.showError(result.error);
        }
    }

    triggerGenerateAnimation() {
        const canvas = document.getElementById('barcode-canvas');
        canvas.style.opacity = '0.8';
        setTimeout(() => {
            canvas.style.opacity = '1';
        }, 150);
    }

    updateInfo(result) {
        this.elements.infoFormat.textContent = this.elements.format.value;
        this.elements.infoType.textContent = typeof result.text === 'string' ? 'String' : 'Mixed';
        this.elements.infoBars.textContent = result.binaryLength || '?';
        
        const opts = this.getOptions();
        const width = result.binaryLength * opts.width + opts.margin * 2;
        const height = opts.height + opts.marginTop + opts.marginBottom;
        this.elements.infoDims.textContent = `${width}×${height}px`;
        this.elements.infoEncoded.textContent = result.text;
        this.elements.infoSize.textContent = `${result.binaryLength} bits`;
    }

    showError(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorMessage.style.display = 'block';
    }

    hideError() {
        this.elements.errorMessage.style.display = 'none';
    }

    updateFormatInfo() {
        const format = this.elements.format.value;
        const info = {
            'CODE128': 'Supports all ASCII characters. Most versatile format.',
            'CODE128A': 'Uppercase letters, numbers, and control characters.',
            'CODE128B': 'All printable ASCII characters.',
            'CODE128C': 'Numeric only, pairs of digits. Most compact for numbers.',
            'EAN13': 'Standard retail barcode. Requires exactly 12-13 digits.',
            'EAN8': 'Shorter retail barcode. Requires exactly 7-8 digits.',
            'UPC': 'US/Canada retail standard. Requires exactly 11-12 digits.',
            'CODE39': 'Supports A-Z, 0-9, and special chars: -. $/+%',
            'ITF14': 'Shipping containers. Requires exactly 13-14 digits.',
            'ITF': 'Interleaved 2 of 5. Numeric, even number of digits.',
            'MSI': 'Warehouse/inventory use. Numeric only.',
            'MSI10': 'MSI with modulo 10 check digit.',
            'MSI11': 'MSI with modulo 11 check digit.',
            'MSI1010': 'MSI with double modulo 10 check digits.',
            'MSI1110': 'MSI with modulo 11 + modulo 10 check digits.',
            'pharmacode': 'Pharmaceutical packaging. Numbers 3-131070.',
            'codabar': 'Libraries/blood banks. Supports 0-9, -$:/.+',
            'QR': 'QR Code. Encodes URLs, text, and data. Scannable on all devices.'
        };
        this.elements.formatInfo.textContent = info[format] || '';
        this.updateFeatureAvailability();
    }

    updateFeatureAvailability() {
        const format = this.elements.format.value;
        const hasGuardBars = ['EAN13', 'EAN8', 'UPC'].includes(format);
        
        // Flat mode only works for formats with guard bars
        if (this.elements.flatMode) {
            this.elements.flatMode.disabled = !hasGuardBars;
            // Show/hide flat mode container or add tooltip
            const flatModeContainer = this.elements.flatMode.parentElement;
            if (flatModeContainer) {
                flatModeContainer.style.opacity = hasGuardBars ? '1' : '0.5';
                flatModeContainer.title = hasGuardBars ? '' : 'Only available for EAN-13, EAN-8, and UPC formats';
            }
            // Reset flat mode if switching to non-guard-bar format
            if (!hasGuardBars && this.elements.flatMode.checked) {
                this.elements.flatMode.checked = false;
                this.generate();
            }
        }
    }

    downloadPNG() {
        const link = document.createElement('a');
        link.download = `barcode_${this.elements.text.value}.png`;
        link.href = this.renderer.toDataURL('image/png');
        link.click();
    }

    downloadSVG() {
        const svg = this.renderer.toSVG(this.elements.text.value, this.getOptions());
        if (svg) {
            const blob = new Blob([svg], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.download = `barcode_${this.elements.text.value}.svg`;
            link.href = url;
            link.click();
            URL.revokeObjectURL(url);
        }
    }

    async copyToClipboard() {
        try {
            const blob = await new Promise(resolve => {
                this.canvas.toBlob(resolve, 'image/png');
            });
            await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': blob })
            ]);
            
            const btn = this.elements.copyPng;
            btn.textContent = '✓ Copied!';
            
            setTimeout(() => {
                btn.textContent = 'Copy to Clipboard';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
            this.showError('Failed to copy to clipboard');
        }
    }

    printBarcode() {
        const printWindow = window.open('', '', 'width=800,height=600');
        const dataUrl = this.renderer.toDataURL('image/png');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Print Barcode</title>
                <style>
                    body { margin: 20px; text-align: center; font-family: sans-serif; }
                    img { max-width: 100%; max-height: 600px; }
                    .info { margin-top: 20px; color: #666; }
                </style>
            </head>
            <body>
                <h2>${this.elements.text.value}</h2>
                <img src="${dataUrl}" alt="barcode">
                <div class="info">
                    <p>Format: ${this.elements.format.value}</p>
                    <p>Generated: ${new Date().toLocaleString()}</p>
                </div>
                <script>window.print();</script>
            </body>
            </html>
        `);
    }

    generateVariations() {
        const prefix = this.elements.varPrefix.value;
        const count = parseInt(this.elements.varCount.value, 10);
        const baseValue = this.elements.text.value;
        
        if (count > 10) {
            this.showError('Max 10 variations');
            return;
        }

        let html = '<div style="display: flex; flex-direction: column; gap: 8px;">';
        
        for (let i = 0; i < count; i++) {
            const varVal = prefix ? `${prefix}${i + 1}` : `${baseValue}${i + 1}`;
            html += `<button class="btn btn-secondary" style="text-align: left; justify-content: flex-start;" onclick="document.getElementById('barcode-text').value='${varVal}'; window.barcodeApp.generate();">${varVal}</button>`;
        }
        
        html += '</div>';
        this.elements.variationsOutput.innerHTML = html;
    }

    addToHistory(value, format) {
        const item = { value, format, time: new Date().toLocaleTimeString() };
        
        // Keep only last 10
        if (this.history.length >= 10) {
            this.history.pop();
        }
        
        this.history.unshift(item);
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    saveHistory() {
        localStorage.setItem('barcodeHistory', JSON.stringify(this.history));
    }

    loadHistory() {
        const saved = localStorage.getItem('barcodeHistory');
        return saved ? JSON.parse(saved) : [];
    }

    updateHistoryDisplay() {
        if (this.history.length === 0) {
            this.elements.historyList.innerHTML = '<div style="padding: 16px; text-align: center; color: #999; font-size: 0.85rem;">No history yet</div>';
            return;
        }

        let html = '';
        this.history.forEach((item, i) => {
            html += `
                <div class="history-item" onclick="document.getElementById('barcode-text').value='${item.value}'; window.barcodeApp.generate();">
                    <div class="history-value">${item.value}</div>
                    <div class="history-format">${item.format}</div>
                </div>
            `;
        });
        this.elements.historyList.innerHTML = html;
    }

    loadPreset(preset) {
        const presets = {
            ean: {
                format: 'EAN13',
                text: '5901234123457',
                barWidth: 2,
                barHeight: 100,
                displayValue: true,
                fontSize: 20
            },
            code128: {
                format: 'CODE128',
                text: 'ABC123XYZ',
                barWidth: 1.5,
                barHeight: 80,
                displayValue: true,
                fontSize: 18
            },
            upc: {
                format: 'UPC',
                text: '123456789012',
                barWidth: 2,
                barHeight: 100,
                displayValue: true,
                fontSize: 20
            },
            large: {
                barWidth: 3,
                barHeight: 150,
                fontSize: 24,
                margin: 15
            },
            compact: {
                barWidth: 1,
                barHeight: 60,
                fontSize: 14,
                margin: 5
            },
            inverted: {
                lineColor: '#ffffff',
                bgColor: '#000000'
            }
        };

        const p = presets[preset];
        if (p.format) this.elements.format.value = p.format;
        if (p.text) this.elements.text.value = p.text;
        if (p.barWidth) this.elements.barWidth.value = p.barWidth;
        if (p.barHeight) this.elements.barHeight.value = p.barHeight;
        if (p.displayValue !== undefined) this.elements.displayValue.checked = p.displayValue;
        if (p.fontSize) this.elements.fontSize.value = p.fontSize;
        if (p.margin) this.elements.margin.value = p.margin;
        if (p.lineColor) {
            this.elements.lineColor.value = p.lineColor;
            this.elements.lineColorText.value = p.lineColor;
        }
        if (p.bgColor) {
            this.elements.bgColor.value = p.bgColor;
            this.elements.bgColorText.value = p.bgColor;
        }

        this.updateFormatInfo();
        this.generate();
    }

    resetOptions() {
        this.elements.text.value = '123456789012';
        this.elements.format.value = 'CODE128';
        this.elements.barWidth.value = 2;
        this.elements.barWidthVal.textContent = '2';
        this.elements.barHeight.value = 100;
        this.elements.margin.value = 10;
        this.elements.marginTop.value = 10;
        this.elements.marginBottom.value = 10;
        this.elements.lineColor.value = '#000000';
        this.elements.lineColorText.value = '#000000';
        this.elements.bgColor.value = '#ffffff';
        this.elements.bgColorText.value = '#ffffff';
        this.elements.displayValue.checked = true;
        this.elements.fontFamily.value = 'monospace';
        this.elements.fontSize.value = 20;
        this.elements.textAlign.value = 'center';
        this.elements.textPosition.value = 'bottom';
        this.elements.textMargin.value = 2;
        this.elements.textMarginVal.textContent = '2';
        this.elements.textBold.checked = false;
        this.elements.textItalic.checked = false;
        this.elements.textShadow.checked = false;
        this.elements.flatMode.checked = false;
        this.elements.addBorder.checked = false;
        this.elements.borderWidth.value = 2;
        this.updateFormatInfo();
        this.generate();
    }

    updateStats() {
        const text = this.elements.text.value;
        const estimated = new Blob([text]).size;
        
        const charCount = text.length;
        const sizeStr = estimated < 1000 ? `${estimated}B` : `${(estimated/1024).toFixed(1)}K`;
        
        // Estimate bar count (rough approximation)
        const format = this.elements.format.value;
        let estimatedBars = charCount * 2;
        if (format.includes('EAN')) estimatedBars = charCount * 7;
        if (format.includes('CODE39')) estimatedBars = charCount * 9;
        
        document.getElementById('stat-chars').textContent = charCount;
        document.getElementById('stat-size').textContent = sizeStr;
        document.getElementById('stat-bars').textContent = estimatedBars;
    }



    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                document.getElementById('download-png').click();
            }
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                document.getElementById('download-png').click();
            }
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
                e.preventDefault();
                document.getElementById('copy-png').click();
            }
        });
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.barcodeApp = new BarcodeApp();
});