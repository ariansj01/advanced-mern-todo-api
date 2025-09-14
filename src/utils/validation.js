const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validatePassword = (password) => {
    return password && password.length >= 6;
};

const validateName = (name) => {
    return name && name.trim().length >= 2;
};

const validateTitle = (title) => {
    return title && title.trim().length >= 1;
};

const validateId = (id) => {
    return id && id.match(/^[0-9a-fA-F]{24}$/);
};

module.exports = {
    validateEmail,
    validatePassword,
    validateName,
    validateTitle,
    validateId
};
