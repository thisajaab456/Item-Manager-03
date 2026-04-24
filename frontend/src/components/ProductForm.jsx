import { useState } from 'react';
import { createProduct } from '../api';
export default function ProductForm({ onProductAdded }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [category, setCategory] = useState('');
    // Add state for price, quantity, category here
    const handleSubmit = async (e) => {
        e.preventDefault();
        await createProduct({ name, description,price:Number(price),quantity:Number(quantity),category });
        // Add price, quantity, category to the object above
        setName('');
        setDescription('');
        setPrice(''),
        setQuantity('');
        setCategory('');
        // Reset your new state values here
        onProductAdded();
    };
    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <h2>Add New Product</h2>
            <div>
                <input placeholder="Product name" value={name}
                    onChange={e => setName(e.target.value)} required />
            </div>
            <div>
                <input placeholder="Description" value={description}
                    onChange={e => setDescription(e.target.value)} required />
            </div>
            {/* Add inputs for price, quantity, category here */}
            <div>
                <input placeholder="Price" value={price}
                    onChange={e => setPrice(e.target.value)} required />
            </div>
            <div>
                <input placeholder="Quantity" value={quantity}
                    onChange={e => setQuantity(e.target.value)} required />
            </div>
            <div>
                <input placeholder="Category" value={category}
                    onChange={e => setCategory(e.target.value)} required />
            </div>
            <button type="submit">Add Product</button>
        </form>
    );
}