import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import Button from '../../components/Button';
import { PlusIcon, PencilIcon, TrashIcon } from '../../components/icons';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import Pagination from '../../components/admin/Pagination';
import type { Product } from '../../types';
import { PRODUCT_CATEGORIES } from '../../types';
import { Input } from '../../components/Input';

const ITEMS_PER_PAGE = 5;

const ProductListPage: React.FC = () => {
    const { products, deleteProduct } = useProducts();
    const navigate = useNavigate();
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('Todas');


    const filteredProducts = useMemo(() => {
      return products
        .filter(product => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .filter(product => 
            filterCategory === 'Todas' || product.category === filterCategory
        )
    }, [products, searchTerm, filterCategory]);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredProducts, currentPage]);

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

    const openConfirmationModal = (product: Product) => {
        setProductToDelete(product);
        setIsModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (productToDelete) {
            deleteProduct(productToDelete.id);
        }
        setIsModalOpen(false);
        setProductToDelete(null);
    };

    return (
        <div className="p-8">
            <header className="flex flex-col md:flex-row justify-between md:items-center mb-10 gap-4">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-wider text-white">Produtos</h1>
                    <p className="text-gray-400 mt-1">Gerencie o catálogo de produtos da sua loja.</p>
                </div>
                <Link to="/admin/products/new">
                    <Button className="flex items-center gap-2 w-full md:w-auto">
                        <PlusIcon className="w-5 h-5" />
                        Adicionar Produto
                    </Button>
                </Link>
            </header>

             <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                    label="Buscar por nome"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Ex: Whey Protein..."
                />
                <div>
                    <label htmlFor="categoryFilter" className="block text-sm font-bold uppercase tracking-wider mb-2">Filtrar por Categoria</label>
                    <select
                        id="categoryFilter"
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="w-full bg-gray-700 border-2 border-gray-600 focus:border-red-600 focus:ring-0 text-white p-3 transition-colors"
                    >
                        <option value="Todas">Todas</option>
                        {PRODUCT_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
            </div>

            <div className="bg-gray-900 rounded-lg border border-gray-700/50 overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-white uppercase bg-gray-700/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Imagem</th>
                            <th scope="col" className="px-6 py-3">Nome do Produto</th>
                            <th scope="col" className="px-6 py-3">Categoria</th>
                            <th scope="col" className="px-6 py-3">Preço</th>
                            <th scope="col" className="px-6 py-3 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedProducts.map(product => (
                            <tr key={product.id} className="bg-gray-900 border-b border-gray-700/50 hover:bg-gray-800/60">
                                <td className="px-6 py-4">
                                    <img src={product.images[0]} alt={product.name} className="w-12 h-12 object-cover rounded-md" />
                                </td>
                                <th scope="row" className="px-6 py-4 font-bold text-white whitespace-nowrap">
                                    {product.name}
                                </th>
                                <td className="px-6 py-4">{product.category}</td>
                                <td className="px-6 py-4">R$ {product.price.toFixed(2).replace('.', ',')}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end items-center gap-4">
                                        <button onClick={() => navigate(`/admin/products/edit/${product.id}`)} className="text-blue-400 hover:text-blue-300 transition-colors" aria-label={`Editar ${product.name}`}>
                                            <PencilIcon className="w-5 h-5"/>
                                        </button>
                                        <button onClick={() => openConfirmationModal(product)} className="text-red-500 hover:text-red-400 transition-colors" aria-label={`Excluir ${product.name}`}>
                                            <TrashIcon className="w-5 h-5"/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                         {filteredProducts.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center py-10 text-gray-400">
                                    Nenhum produto encontrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
             
             {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}

             <ConfirmationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Confirmar Exclusão"
                message={
                    <p>Tem certeza que deseja excluir o produto <strong>{productToDelete?.name}</strong>? Esta ação não pode ser desfeita.</p>
                }
            />
        </div>
    );
};

export default ProductListPage;