import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteContent } from '../../context/SiteContentContext';
import { useToast } from '../../context/ToastContext';
import type { SiteContent, AboutContent, FeatureContent } from '../../types';
import Button from '../../components/Button';
import { Input, Textarea } from '../../components/Input';
import Accordion from '../../components/admin/Accordion';
import ImagePreviewInput from '../../components/admin/ImagePreviewInput';

const EditAboutPage: React.FC = () => {
    const { content, updateSiteContent } = useSiteContent();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [formData, setFormData] = useState<AboutContent | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (content) {
            setFormData(content.about);
        }
    }, [content]);

    if (!formData) {
        return <div className="p-8">Carregando formulário...</div>;
    }

    const handleNestedChange = <T extends keyof AboutContent>(section: T, field: keyof AboutContent[T], value: string) => {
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

    const handlePillarChange = (index: number, field: keyof FeatureContent, value: string) => {
         setFormData(prevData => {
            if (!prevData) return null;
            const newPillars = [...prevData.pillars.items];
            newPillars[index] = { ...newPillars[index], [field]: value };
            return {
                ...prevData,
                pillars: {
                    ...prevData.pillars,
                    items: newPillars as [FeatureContent, FeatureContent, FeatureContent]
                }
            };
        });
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        if (content && formData) {
            const updatedContent: SiteContent = { ...content, about: formData };
            updateSiteContent(updatedContent);
            setTimeout(() => {
                showToast('Página Sobre atualizada com sucesso!');
                setIsSaving(false);
                navigate('/admin');
            }, 500);
        }
    };
    
    return (
        <div className="p-8">
             <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">Editar <span className="text-red-600">Página Sobre</span></h1>
            </header>
            <form onSubmit={handleSubmit} className="max-w-4xl space-y-4">
                
                <Accordion title="Cabeçalho" isOpenDefault>
                    <div className="p-6 bg-gray-900 space-y-4">
                        <Input label="Título" value={formData.header.title} onChange={(e) => handleNestedChange('header', 'title', e.target.value)} />
                        <Input label="Palavra em Destaque" value={formData.header.highlightedWord} onChange={(e) => handleNestedChange('header', 'highlightedWord', e.target.value)} />
                        <ImagePreviewInput label="URL da Imagem de Fundo" value={formData.header.backgroundImageUrl} onChange={(e) => handleNestedChange('header', 'backgroundImageUrl', e.target.value)} />
                    </div>
                </Accordion>

                <Accordion title="Seção de Missão">
                    <div className="p-6 bg-gray-900 space-y-4">
                        <Input label="Título" value={formData.mission.title} onChange={(e) => handleNestedChange('mission', 'title', e.target.value)} />
                        <Input label="Palavra em Destaque" value={formData.mission.highlightedWord} onChange={(e) => handleNestedChange('mission', 'highlightedWord', e.target.value)} />
                        <Textarea label="Texto" value={formData.mission.text} onChange={(e) => handleNestedChange('mission', 'text', e.target.value)} rows={5} />
                        <ImagePreviewInput label="URL da Imagem" value={formData.mission.imageUrl} onChange={(e) => handleNestedChange('mission', 'imageUrl', e.target.value)} />
                    </div>
                </Accordion>

                 <Accordion title="Seção de Pilares">
                    <div className="p-6 bg-gray-900 space-y-4">
                        <Input label="Título" value={formData.pillars.title} onChange={(e) => handleNestedChange('pillars', 'title', e.target.value)} />
                        <Input label="Palavra em Destaque" value={formData.pillars.highlightedWord} onChange={(e) => handleNestedChange('pillars', 'highlightedWord', e.target.value)} />
                         {formData.pillars.items.map((pillar, index) => (
                            <div key={index} className="space-y-2 pt-4 mt-4 border-t border-gray-700/50">
                               <p className="font-bold">Pilar {index+1}</p>
                               <Input label="Título" value={pillar.title} onChange={(e) => handlePillarChange(index, 'title', e.target.value)} />
                               <Textarea label="Descrição" value={pillar.description} onChange={(e) => handlePillarChange(index, 'description', e.target.value)} rows={2}/>
                            </div>
                         ))}
                     </div>
                </Accordion>
                
                <Accordion title='Seção "Esquadrão"'>
                    <div className="p-6 bg-gray-900 space-y-4">
                        <Input label="Título" value={formData.squad.title} onChange={(e) => handleNestedChange('squad', 'title', e.target.value)} />
                        <Input label="Palavra em Destaque" value={formData.squad.highlightedWord} onChange={(e) => handleNestedChange('squad', 'highlightedWord', e.target.value)} />
                        <Textarea label="Texto" value={formData.squad.text} onChange={(e) => handleNestedChange('squad', 'text', e.target.value)} rows={5} />
                        <ImagePreviewInput label="URL da Imagem" value={formData.squad.imageUrl} onChange={(e) => handleNestedChange('squad', 'imageUrl', e.target.value)} />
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

export default EditAboutPage;