const { subscribe } = require('./todoEmitter');

// Subscribe to todo events
subscribe('todoCreated', (todo) => {
    console.log('📝 New todo created:', todo.title);
    // Here you can add logic like:
    // - Send notification
    // - Update analytics
    // - Log to database
});

subscribe('todoUpdated', (todo) => {
    console.log('✏️ Todo updated:', todo.title, 'Status:', todo.done ? 'Done' : 'Pending');
    // Here you can add logic like:
    // - Send email notification
    // - Update cache
    // - Trigger webhook
});

subscribe('todoDeleted', (data) => {
    console.log('🗑️ Todo deleted with ID:', data.id);
    // Here you can add logic like:
    // - Clean up related data
    // - Send confirmation
    // - Update statistics
});

module.exports = {
    // Export if needed elsewhere
};
