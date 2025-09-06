import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteContent } from '../../context/SiteContentContext';
import { useToast } from '../../context/ToastContext';
import type { SiteContent, HomeContent } from '../../types';
import Button from '../../components/Button';
import { Input, Textarea } from '../../components/Input';
import Accordion from '../../components/admin/Accordion';
import ImagePreviewInput from '../../components/admin/ImagePreviewInput';

const EditHomePage: React.FC = () => {
    const { content, updateSiteContent } = useSiteContent();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [formData, setFormData] = useState<HomeContent | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (content) {
            setFormData(content.home);
        }
    }, [content]);

    if (!formData) {
        return <div className="p-8">Carregando formulário...</div>;
    }

    const handleChange = (section: keyof HomeContent, value: any, index?: number, field?: string) => {
        setFormData(prevData => {
            if (!prevData) return null;
            const newData = JSON.parse(JSON.stringify(prevData));
            if (index !== undefined && field && Array.isArray(newData[section])) {
                 (newData[section] as any[])[index][field] = value;
            } else {
                 (newData as any)[section] = value;
            }
            return newData;
        });
    };

    const handleHeroChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => prev ? { ...prev, hero: { ...prev.hero, [name]: value } } : null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        if (content && formData) {
            const updatedContent: SiteContent = { ...content, home: formData };
            updateSiteContent(updatedContent);
            setTimeout(() => {
                showToast('Página Home atualizada com sucesso!');
                setIsSaving(false);
                navigate('/admin');
            }, 500);
        }
    };
    
    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">Editar <span className="text-red-600">Página Home</span></h1>
            </header>
            <form onSubmit={handleSubmit} className="max-w-4xl space-y-4">
                
                <Accordion title="Seção Principal (Hero)" isOpenDefault>
                    <div className="space-y-4 p-6 bg-gray-900">
                        <Input label="Linha de Título 1" name="titleLine1" value={formData.hero.titleLine1} onChange={handleHeroChange} />
                        <Input label="Linha de Título 2" name="titleLine2" value={formData.hero.titleLine2} onChange={handleHeroChange} />
                        <Input label="Palavra em Destaque" name="highlightedWord" value={formData.hero.highlightedWord} onChange={handleHeroChange} />
                        <Textarea label="Subtítulo" name="subtitle" value={formData.hero.subtitle} onChange={handleHeroChange} rows={3} />
                        <Input label="Texto do Botão" name="buttonText" value={formData.hero.buttonText} onChange={handleHeroChange} />
                        <ImagePreviewInput label="URL da Imagem de Fundo" name="backgroundImageUrl" value={formData.hero.backgroundImageUrl} onChange={handleHeroChange} />
                    </div>
                </Accordion>

                <Accordion title="Seção de Diferenciais">
                     <div className="space-y-6 p-6 bg-gray-900">
                        {formData.features.map((feature, index) => (
                            <div key={index} className="space-y-2 border-l-4 border-gray-700 pl-4">
                               <p className="font-bold text-lg">Diferencial {index+1}</p>
                               <Input label="Título" value={feature.title} onChange={(e) => handleChange('features', e.target.value, index, 'title')} />
                               <Textarea label="Descrição" value={feature.description} onChange={(e) => handleChange('features', e.target.value, index, 'description')} rows={2}/>
                            </div>
                        ))}
                     </div>
                </Accordion>

                <Accordion title="Seção de Categorias">
                     <div className="space-y-6 p-6 bg-gray-900">
                         {formData.categories.map((category, index) => (
                            <div key={index} className="space-y-2 border-l-4 border-gray-700 pl-4">
                               <p className="font-bold text-lg">Categoria {index+1}</p>
                               <Input label="Nome" value={category.name} onChange={(e) => handleChange('categories', e.target.value, index, 'name')} />
                               <ImagePreviewInput label="URL da Imagem" value={category.imageUrl} onChange={(e) => handleChange('categories', e.target.value, index, 'imageUrl')} />
                            </div>
                         ))}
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

export default EditHomePage;