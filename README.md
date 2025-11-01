# Timestamp Formatter

A Next.js web application that automatically adds line breaks before timestamps in text files.

## Features

- 📁 Upload .txt files with timestamps
- ⚡ Automatically detects timestamps in format `[HH:MM]` or `[HH:MM:SS]`
- ✨ Adds line breaks before each timestamp for better readability
- 📊 Shows processing statistics (original vs formatted line count)
- 💾 Download the formatted file
- 🎨 Beautiful, responsive UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd timestamp-formatter
```

2. Install dependencies:
```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
npm run build
npm start
```

## Usage

1. **Upload File**: Click the upload area or drag and drop a .txt file
2. **Process**: Click "Format Timestamps" to process the file
3. **Preview**: View the first 20 lines of the formatted text
4. **Download**: Click "Download Formatted File" to save the result
5. **Reset**: Click "Reset" to process another file

## Example

**Before:**
```
日本語トランスクリプト
[00:00] Speaker 1: Hello world [00:30] Speaker 2: Good morning
```

**After:**
```
日本語トランスクリプト

[00:00] Speaker 1: Hello world
[00:30] Speaker 2: Good morning
```

## Technology Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 19** - UI library

## Project Structure

```
timestamp-formatter/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main page with file upload and processing
│   └── globals.css     # Global styles with Tailwind
├── public/             # Static assets
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── next.config.js      # Next.js configuration
```

## License

ISC
