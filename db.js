// In-memory mock database store
const records = [];
let nextId = 1;

const pool = {
  query: async (text, params) => {
    const queryStr = text.trim().toLowerCase();
    
    // Handle CREATE TABLE (mock success)
    if (queryStr.startsWith('create table')) {
      return { rows: [] };
    }
    
    // Handle SELECT * FROM records
    if (queryStr.startsWith('select')) {
      return { rows: [...records] };
    }
    
    // Handle INSERT INTO records
    if (queryStr.startsWith('insert')) {
      // params = [title, category, description, status]
      const newRecord = {
        id: nextId++,
        title: params[0],
        category: params[1],
        description: params[2],
        status: params[3] || 'Pending'
      };
      records.push(newRecord);
      return { rows: [newRecord] };
    }
    
    return { rows: [] };
  }
};

console.log("Mock database storage initialized successfully.");
module.exports = pool;