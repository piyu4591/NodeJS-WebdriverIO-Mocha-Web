# Contributing Guidelines

## 🤝 How to Contribute

Thank you for considering contributing to this framework! Here are some guidelines.

## 📝 Code Standards

### JavaScript Style Guide

- Use ES6+ features
- Follow ESLint configuration
- Use Prettier for formatting
- Write descriptive variable names
- Add JSDoc comments for functions

### Example:

```javascript
/**
 * Get product details by index
 * @param {number} index - Product index (0-based)
 * @returns {Promise<object>} Product details
 */
async getProductDetails(index) {
    const product = await this.getProductByIndex(index);
    return {
        name: await product.getName(),
        price: await product.getPrice()
    };
}
```

## 📂 File Organization

### Page Objects
- One page object per page
- Inherit from BasePage
- Group selectors at the top
- Methods below selectors

### Test Specs
- One spec file per feature
- Use descriptive describe blocks
- One assertion per test (ideally)
- Use beforeEach for setup

### Test Data
- Centralize in `test/data/`
- Use constants for static values
- Group related data

## ✅ Testing Checklist

Before submitting:

- [ ] Tests pass locally
- [ ] Code follows style guide
- [ ] No console.log statements
- [ ] Added JSDoc comments
- [ ] Updated README if needed
- [ ] No hard-coded values
- [ ] Proper error handling

## 🐛 Reporting Issues

When reporting bugs:

1. Describe the issue
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Screenshots if applicable
6. Environment details

## 🔄 Pull Request Process

1. Fork the repository
2. Create feature branch
3. Make changes
4. Run tests
5. Submit PR with description

## 📚 Documentation

- Update README.md for new features
- Add JSDoc comments
- Update CHANGELOG
- Include examples

## ❓ Questions?

Feel free to ask questions or request clarification!
