# Lexiscan-AI

Lexiscan-AI is a powerful legal document NLP engine powered by Google's Gemini 2.5 Flash model. It automatically extracts key information from contract texts, transforming unstructured legal documents into structured JSON data.

## Features

- **Entity Extraction**: Automatically identifies party names, signatory names, and other key stakeholders.
- **Contract Analysis**: Extracts effective dates, termination dates, and contract values.
- **Legal Insights**: Identifies jurisdiction, governing law, and payment terms.
- **Clause Detection**: Detects the presence of confidentiality and arbitration clauses.
- **Structured Output**: Returns precise JSON data for easy integration.

## Tech Stack

- **Frontend**: React + Vite
- **AI**: Google Gemini 2.5 Flash API
- **Styling**: Vanilla CSS (Tailwind CSS compatible)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Google AI Studio API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/USER_NAME/Lexiscan-AI.git
   cd Lexiscan-AI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory and add your Gemini credentials:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   VITE_GEMINI_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Usage

Simply paste your contract text into the input field and click "Analyze". Lexiscan-AI will process the document and display the extracted entities in a structured format.

## License

MIT
