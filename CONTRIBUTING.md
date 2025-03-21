# Contributing to DuckBuck

First off, thank you for considering contributing to DuckBuck! It's people like you that make DuckBuck such a great tool.

## Code of Conduct

By participating in this project, you are expected to uphold our Code of Conduct. Please report unacceptable behavior to [conduct@duckbuck.app](mailto:conduct@duckbuck.app).

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* Use a clear and descriptive title
* Describe the exact steps which reproduce the problem
* Provide specific examples to demonstrate the steps
* Describe the behavior you observed after following the steps
* Explain which behavior you expected to see instead and why
* Include screenshots if possible

### Suggesting Enhancements

If you have a suggestion for the project, we'd love to hear it! Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* A clear and descriptive title
* A detailed description of the proposed functionality
* Any possible drawbacks or alternatives you've considered
* If applicable, some example screenshots or mockups

### Pull Requests

1. Fork the repo and create your branch from `main`
2. If you've added code that should be tested, add tests
3. If you've changed APIs, update the documentation
4. Ensure the test suite passes
5. Make sure your code lints
6. Issue that pull request!

## Development Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/DuckBuck-Web.git
   ```
3. Install dependencies:
   ```bash
   cd DuckBuck-Web
   npm install
   ```
4. Create a branch for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Style Guide

### Git Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line

### JavaScript/TypeScript Style Guide

* Use TypeScript for all new code
* Follow the existing code style
* Use meaningful variable names
* Comment your code when necessary
* Use async/await over promises
* Keep functions small and focused

### CSS/Tailwind Style Guide

* Use Tailwind utility classes when possible
* Keep custom CSS to a minimum
* Follow mobile-first approach
* Use semantic class names when custom CSS is needed

## Project Structure

```
DuckBuck-Web/
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── hooks/         # Custom React hooks
│   ├── utils/         # Utility functions
│   ├── types/         # TypeScript types
│   └── assets/        # Static assets
├── public/            # Public assets
└── tests/            # Test files
```

## Testing

```bash
# Run all tests
npm test

# Run specific test file
npm test path/to/test

# Run tests in watch mode
npm test:watch
```

## Documentation

* Comment your code when the behavior isn't immediately obvious
* Update the README.md if you change functionality
* Add JSDoc comments for functions and components
* Update type definitions when changing interfaces

## Questions?

Feel free to reach out to the maintainers if you have any questions. We're here to help!
