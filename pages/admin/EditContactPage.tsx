import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteContent } from '../../context/SiteContentContext';
import { useToast } from '../../context/ToastContext';
import type { SiteContent, ContactContent } from '../../types';
import Button from '../../components/Button';
import { Input } from '../../components/Input';
import Accordion from '../../components/admin/Accordion';

const EditContactPage: React.FC = () => {
    const { content, updateSiteContent } = useSiteContent();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [formData, setFormData] = useState<ContactContent | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (content) {
            setFormData(content.contact);
        }
    }, [content]);

    if (!formData) {
        return <div className="p-8">Carregando formulário...</div>;
    }
    
    const handleNestedChange = <T extends 'header' | 'info' | 'socials'>(section: T, field: keyof ContactContent[T], value: string) => {
         setFormData(prevData => {
            if (!prevData) return null;
            return {
                ...prevData,
                [section]: {
                    ...prevData[section],
                    [field]: value
                }
            };
        });
    }


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        if (content && formData) {
            const updatedContent: SiteContent = { ...content, contact: formData };
            updateSiteContent(updatedContent);
            setTimeout(() => {
                showToast('Página de Contato atualizada com sucesso!');
                setIsSaving(false);
                navigate('/admin');
            }, 500);
        }
    };
    
    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">Editar <span className="text-red-600">Página Contato</span></h1>
            </header>
            <form onSubmit={handleSubmit} className="max-w-4xl space-y-4">
                
                <Accordion title="Cabeçalho" isOpenDefault>
                    <div className="space-y-4 p-6 bg-gray-900">
                        <Input label="Título" value={formData.header.title} onChange={(e) => handleNestedChange('header', 'title', e.target.value)} />
                        <Input label="Palavra em Destaque" value={formData.header.highlightedWord} onChange={(e) => handleNestedChange('header', 'highlightedWord', e.target.value)} />
                        <Input label="Subtítulo" value={formData.header.subtitle} onChange={(e) => handleNestedChange('header', 'subtitle', e.target.value)} />
                    </div>
                </Accordion>
                
                <Accordion title="Informações de Contato">
                    <div className="space-y-4 p-6 bg-gray-900">
                        <Input label="Endereço" value={formData.info.address} onChange={(e) => handleNestedChange('info', 'address', e.target.value)} />
                        <Input label="E-mail" type="email" value={formData.info.email} onChange={(e) => handleNestedChange('info', 'email', e.target.value)} />
                        <Input label="Horário de Atendimento" value={formData.info.hours} onChange={(e) => handleNestedChange('info', 'hours', e.target.value)} />
                    </div>
                </Accordion>
                
                <Accordion title="Links de Redes Sociais">
                    <div className="space-y-4 p-6 bg-gray-900">
                        <Input label="Instagram URL" value={formData.socials.instagram} onChange={(e) => handleNestedChange('socials', 'instagram', e.target.value)} />
                        <Input label="Facebook URL" value={formData.socials.facebook} onChange={(e) => handleNestedChange('socials', 'facebook', e.target.value)} />
                        <Input label="YouTube URL" value={formData.socials.youtube} onChange={(e) => handleNestedChange('socials', 'youtube', e.target.value)} />
                    </div>
                </Accordion>

                <div className="flex justify-end gap-4 pt-6 mt-6 border-t border-gray-700/50">
                    <Button type="button" variant="secondary" onClick={() => navigate('/admin')}>Cancelar</Button>
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? 'Salvando...' : 'Salvar Alterações'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default EditContactPage;