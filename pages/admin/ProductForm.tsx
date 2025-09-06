import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import { useToast } from '../../context/ToastContext';
import type { Product } from '../../types';
import { PRODUCT_CATEGORIES, PRODUCT_BADGES } from '../../types';
import Button from '../../components/Button';
import { Input, Textarea } from '../../components/Input';
import { TrashIcon } from '../../components/icons';

const ProductForm: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getProductById, addProduct, updateProduct } = useProducts();
    const { showToast } = useToast();

    const isEditMode = Boolean(id);
    const [product, setProduct] = useState<Omit<Product, 'id'>>({
        name: '',
        description: '',
        longDescription: '',
        price: 0,
        images: [''], // Start with one empty image field
        category: 'Proteínas',
        badge: '',
        reviews: [],
    });
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            const existingProduct = getProductById(Number(id));
            if (existingProduct) {
                // Ensure images is always an array, even if it's empty
                setProduct({...existingProduct, images: existingProduct.images.length > 0 ? existingProduct.images : ['']});
            } else {
                navigate('/admin/products');
            }
        }
    }, [id, isEditMode, getProductById, navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) || 0 : value }));
    };

    const handleImageChange = (index: number, value: string) => {
        // Correctly update only the specific image URL without affecting others
        const newImages = [...product.images];
        newImages[index] = value;
        setProduct(prev => ({ ...prev, images: newImages }));
    };

    const addImageField = () => {
        setProduct(prev => ({ ...prev, images: [...prev.images, ''] }));
    };

    const removeImageField = (index: number) => {
        setProduct(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);

        const finalProduct = {
            ...product,
            images: product.images.filter(url => url && url.trim() !== '')
        };
        
        setTimeout(() => { // Simulate async operation
            if (isEditMode) {
                updateProduct({ ...finalProduct, id: Number(id) });
                showToast('Produto atualizado com sucesso!');
            } else {
                // @ts-ignore - reviews are not part of the data for a new product.
                const { reviews, ...productData } = finalProduct;
                addProduct(productData);
                showToast('Produto adicionado com sucesso!');
            }
            setIsSaving(false);
            navigate('/admin/products');
        }, 500);
    };

    return (
        <div className="p-8">
             <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">
                    {isEditMode ? <>Editar <span className="text-red-600">Produto</span></> : <>Adicionar <span className="text-red-600">Produto</span></>}
                </h1>
            </header>

            <form onSubmit={handleSubmit} className="max-w-4xl bg-gray-900 p-8 rounded-lg border border-gray-700/50 space-y-6">
                <Input label="Nome do Produto" name="name" value={product.name} onChange={handleChange} required />
                <Textarea label="Descrição Curta" name="description" value={product.description} onChange={handleChange} required rows={3} />
                <Textarea label="Descrição Longa" name="longDescription" value={product.longDescription} onChange={handleChange} required rows={6} />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Preço" name="price" type="number" step="0.01" value={product.price} onChange={handleChange} required />
                    <div>
                        <label htmlFor="category" className="block text-sm font-bold uppercase tracking-wider mb-2">Categoria</label>
                        <select
                            id="category"
                            name="category"
                            value={product.category}
                            onChange={handleChange}
                            className="w-full bg-gray-700 border-2 border-gray-600 focus:border-red-600 focus:ring-0 text-white p-3 transition-colors"
                        >
                            {PRODUCT_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                </div>
                
                <div>
                    <label htmlFor="badge" className="block text-sm font-bold uppercase tracking-wider mb-2">Selo (Badge)</label>
                    <select
                        id="badge"
                        name="badge"
                        value={product.badge || ''}
                        onChange={handleChange}
                        className="w-full bg-gray-700 border-2 border-gray-600 focus:border-red-600 focus:ring-0 text-white p-3 transition-colors"
                    >
                        {PRODUCT_BADGES.map(b => <option key={b} value={b}>{b || 'Nenhum'}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-bold uppercase tracking-wider mb-2">URLs das Imagens</label>
                    <div className="space-y-3">
                        {product.images.map((url, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <input
                                    type="url"
                                    value={url}
                                    onChange={(e) => handleImageChange(index, e.target.value)}
                                    placeholder="https://exemplo.com/imagem.jpg"
                                    className="w-full flex-grow bg-gray-700 border-2 border-gray-600 focus:border-red-600 focus:ring-0 text-white p-3 transition-colors"
                                />
                                {product.images.length > 1 && (
                                     <Button 
                                        type="button" 
                                        variant="secondary" 
                                        onClick={() => removeImageField(index)} 
                                        className="!p-3 flex-shrink-0"
                                        aria-label={`Remover imagem ${index + 1}`}
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                    <Button 
                        type="button" 
                        variant="secondary" 
                        onClick={addImageField} 
                        className="mt-4"
                    >
                        Adicionar Imagem
                    </Button>
                     {product.images.filter(img => img).length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-4 p-4 bg-gray-800 border border-gray-700/50 rounded-md">
                            {product.images.filter(img => img).map((url, index) => (
                                <img 
                                    key={index}
                                    src={url} 
                                    alt={`Preview ${index + 1}`} 
                                    className="w-24 h-24 object-cover rounded-md border-2 border-gray-600"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                    }}
                                    onLoad={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'block';
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </div>


                <div className="flex justify-end gap-4 pt-4 border-t border-gray-700/50">
                    <Button type="button" variant="secondary" onClick={() => navigate('/admin/products')}>Cancelar</Button>
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? 'Salvando...' : (isEditMode ? 'Salvar Alterações' : 'Adicionar Produto')}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;