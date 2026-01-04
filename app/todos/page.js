'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Navigation from '../components/Navigation';

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;
      setTodos(data || []);
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const { data, error } = await supabase
        .from('todos')
        .insert([{ todo_item: newTodo.trim() }])
        .select();

      if (error) throw error;
      setTodos([...todos, ...data]);
      setNewTodo('');
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#B6C2D9'
    }}>
      <Navigation />
      <div style={{
        maxWidth: '672px',
        margin: '0 auto',
        padding: '32px 16px'
      }}>
        <div style={{ 
          position: 'relative',
          padding: '32px',
          backgroundColor: 'transparent'
        }}>
          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ 
              fontSize: '2.25rem',
              fontWeight: 'bold',
              marginBottom: '32px',
              color: '#272932',
              fontFamily: 'Arial, Helvetica, sans-serif',
              margin: '0 0 32px 0'
            }}>
              Todos for Today
            </h1>
          </div>

          {loading ? (
            <p style={{ 
              fontFamily: 'Arial, Helvetica, sans-serif', 
              color: '#272932' 
            }}>
              Loading...
            </p>
          ) : todos.length === 0 ? (
            <p style={{ 
              marginBottom: '24px',
              fontFamily: 'Arial, Helvetica, sans-serif',
              color: '#828489'
            }}>
              you have an empty todo list for the day. add items below.
            </p>
          ) : (
            <ul style={{ 
              marginBottom: '24px',
              listStyle: 'none',
              padding: 0
            }}>
              {todos.map((todo) => (
                <li 
                  key={todo.id} 
                  style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px',
                    borderRadius: '4px',
                    fontFamily: 'Arial, Helvetica, sans-serif',
                    backgroundColor: '#B6C2D9',
                    marginBottom: '12px'
                  }}
                >
                  <span style={{ color: '#272932' }}>{todo.todo_item}</span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    style={{ 
                      marginLeft: '16px',
                      color: '#9E90A2',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#272932'}
                    onMouseLeave={(e) => e.target.style.color = '#9E90A2'}
                    aria-label="Delete todo"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      style={{ width: '20px', height: '20px' }}
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path 
                        fillRule="evenodd" 
                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" 
                        clipRule="evenodd" 
                      />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={addTodo} style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'flex-end'
          }}>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="get my stuff done today"
                style={{ 
                  width: '100%',
                  padding: '8px 0',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: '2px solid #272932',
                  fontFamily: 'Arial, Helvetica, sans-serif',
                  color: '#272932',
                  fontSize: '16px',
                  outline: 'none'
                }}
              />
            </div>
            <button
              type="submit"
              style={{ 
                padding: '8px 24px',
                borderRadius: '4px',
                fontFamily: 'Arial, Helvetica, sans-serif',
                backgroundColor: '#4D7EA8',
                color: '#B6C2D9',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#272932'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#4D7EA8'}
            >
              Add Item
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
