# v0 Website Generator - Figma Plugin

A Figma plugin that generates websites from FigJam sticky notes using the [v0 Platform API](https://v0.dev/docs/api/platform).

## 🚀 Features

- **Sticky Note Detection**: Automatically detects selected sticky notes in FigJam
- **AI-Powered Generation**: Uses v0's AI to generate modern, responsive websites
- **Real-time Progress**: Shows generation progress with animated progress bars
- **Direct Links**: Provides direct links to both the v0 chat and generated website
- **Error Handling**: Comprehensive error handling with retry functionality

## 📋 Prerequisites

- Figma account with FigJam access
- v0 Platform API key (included in the plugin)

## 🛠️ Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the plugin:
   ```bash
   npm run build
   ```
4. In Figma, go to **Plugins > Development > Import plugin from manifest**
5. Select the `manifest.json` file from this project

## 🎯 How to Use

1. **Open FigJam**: Create or open a FigJam file
2. **Create Sticky Notes**: Add sticky notes with your website ideas
3. **Select a Sticky Note**: Click on a sticky note to select it
4. **Run the Plugin**: Go to **Plugins > v0 Website Generator**
5. **Generate Website**: Click "Generate Website" in the plugin UI
6. **View Results**: Use the provided links to view your generated website

## 📝 Example Sticky Note Content

The plugin works best with descriptive sticky notes. Here are some examples:

- "A modern landing page for a coffee shop with online ordering"
- "Portfolio website for a graphic designer with dark theme"
- "E-commerce site for handmade jewelry with product gallery"
- "Restaurant website with menu, reservations, and contact info"

## 🔧 Technical Details

### Architecture

- **Frontend**: HTML/CSS/JavaScript UI with modern design
- **Backend**: TypeScript plugin code with Figma API integration
- **API**: v0 Platform API for website generation
- **Build**: TypeScript compilation with watch mode

### API Integration

The plugin integrates with the following v0 Platform API endpoints:

- `POST /chats` - Create new chat sessions
- `POST /chats/{id}/messages` - Send messages to generate websites
- `GET /chats/{id}/versions` - Retrieve generated website versions

### File Structure

```
├── code.ts          # Main plugin logic
├── ui.html          # Plugin UI interface
├── manifest.json    # Plugin configuration
├── package.json     # Dependencies and scripts
├── tsconfig.json    # TypeScript configuration
└── README.md        # Documentation
```

## 🎨 UI Features

- **Responsive Design**: Clean, modern interface that matches Figma's design language
- **Status Indicators**: Visual feedback for different states (loading, success, error)
- **Progress Animation**: Animated progress bar during generation
- **Direct Links**: One-click access to generated websites and v0 chats

## 🚨 Error Handling

The plugin handles various error scenarios:

- **No Selection**: Prompts user to select a sticky note
- **API Errors**: Shows specific error messages with retry options
- **Network Issues**: Graceful handling of connectivity problems
- **Invalid Content**: Handles empty or invalid sticky note content

## 🔄 Development

### Build Commands

```bash
# Build the plugin
npm run build

# Watch for changes during development
npm run watch

# Lint the code
npm run lint

# Fix linting issues
npm run lint:fix
```

### Development Workflow

1. Make changes to `code.ts` or `ui.html`
2. Run `npm run build` to compile TypeScript
3. Reload the plugin in Figma to see changes
4. Use `npm run watch` for automatic rebuilding during development

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions:

1. Check the [Figma Plugin Documentation](https://www.figma.com/plugin-docs/)
2. Review the [v0 Platform API Documentation](https://v0.dev/docs/api/platform)
3. Open an issue in this repository

## 🔮 Future Enhancements

- [ ] Support for multiple sticky notes
- [ ] Custom website templates
- [ ] Deployment options (Vercel, Netlify)
- [ ] Website preview within the plugin
- [ ] Export generated code
- [ ] Integration with Figma design tokens

---

**Built with ❤️ for the Figma community**
