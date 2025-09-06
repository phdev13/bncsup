import React, { useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import type { Review } from '../../types';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import { TrashIcon, PencilIcon } from '../../components/icons';
import StarRating from '../../components/StarRating';
import Button from '../../components/Button';
import { Textarea } from '../../components/Input';


const ReviewListPage: React.FC = () => {
    const { getAllReviews, deleteReview, addAdminReplyToReview } = useProducts();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);
    
    const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
    const [reviewToReply, setReviewToReply] = useState<Review | null>(null);
    const [replyText, setReplyText] = useState('');


    const allReviews = getAllReviews().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const openDeleteModal = (review: Review) => {
        setReviewToDelete(review);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (reviewToDelete) {
            deleteReview(reviewToDelete.productId, reviewToDelete.id);
        }
        setIsDeleteModalOpen(false);
        setReviewToDelete(null);
    };

    const openReplyModal = (review: Review) => {
        setReviewToReply(review);
        setReplyText(review.adminReply?.text || '');
        setIsReplyModalOpen(true);
    };

    const handleConfirmReply = () => {
        if (reviewToReply && replyText) {
            addAdminReplyToReview(reviewToReply.productId, reviewToReply.id, replyText);
        }
        setIsReplyModalOpen(false);
        setReviewToReply(null);
        setReplyText('');
    };

    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">Gerenciar Avaliações</h1>
                <p className="text-gray-400 mt-1">Modere as avaliações de produtos enviadas pelos clientes.</p>
            </header>

            <div className="bg-gray-900 rounded-lg border border-gray-700/50 overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-white uppercase bg-gray-700/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Produto</th>
                            <th scope="col" className="px-6 py-3">Autor</th>
                            <th scope="col" className="px-6 py-3">Nota</th>
                            <th scope="col" className="px-6 py-3">Comentário</th>
                            <th scope="col" className="px-6 py-3">Status Resposta</th>
                            <th scope="col" className="px-6 py-3 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allReviews.map(review => (
                            <tr key={review.id} className="bg-gray-900 border-b border-gray-700/50 hover:bg-gray-800/60">
                                <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{review.productName}</td>
                                <td className="px-6 py-4">{review.author}</td>
                                <td className="px-6 py-4"><StarRating rating={review.rating} /></td>
                                <td className="px-6 py-4 max-w-sm truncate">{review.comment}</td>
                                <td className="px-6 py-4">
                                    {review.adminReply ? (
                                        <span className="text-green-400 font-semibold">Respondido</span>
                                    ) : (
                                        <span className="text-gray-400">Pendente</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end items-center gap-4">
                                        <Button onClick={() => openReplyModal(review)} variant="secondary" className="!py-2 !px-3 flex items-center gap-2">
                                            <PencilIcon className="w-4 h-4"/>
                                            {review.adminReply ? 'Editar' : 'Responder'}
                                        </Button>
                                        <button onClick={() => openDeleteModal(review)} className="text-red-500 hover:text-red-400 transition-colors p-2" aria-label={`Excluir avaliação de ${review.author}`}>
                                            <TrashIcon className="w-5 h-5"/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {allReviews.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center py-10 text-gray-400">
                                    Nenhuma avaliação encontrada.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Confirmar Exclusão"
                message={<p>Tem certeza que deseja excluir esta avaliação? Esta ação não pode ser desfeita.</p>}
            />

            {isReplyModalOpen && reviewToReply && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setIsReplyModalOpen(false)}>
                    <div className="bg-gray-800 w-full max-w-lg p-8 border-t-4 border-red-600" onClick={e => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold uppercase text-white mb-4">Responder Avaliação</h2>
                        <div className="bg-gray-900 p-4 mb-4 rounded-md">
                            <p className="font-bold">{reviewToReply.author} disse:</p>
                            <p className="text-gray-300 italic">"{reviewToReply.comment}"</p>
                        </div>
                        <Textarea 
                            label="Sua Resposta"
                            id="admin-reply"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            rows={4}
                        />
                        <div className="flex justify-end gap-4 mt-6">
                            <Button variant="secondary" onClick={() => setIsReplyModalOpen(false)}>Cancelar</Button>
                            <Button onClick={handleConfirmReply}>Salvar Resposta</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReviewListPage;