import React, { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function EditorNew() {
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [summary, setSummary] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState(1);
    const create = trpc.articles.create.useMutation();
    const [, navigate] = useLocation();

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await create.mutateAsync({
                title,
                slug: slug || title.toLowerCase().replace(/\s+/g, "-"),
                content,
                summary,
                categoryId,
            });
            navigate(`/editor`);
        } catch (err) {
            console.error(err);
            alert("Erreur lors de la création");
        }
    };

    return (
        <div className="container mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle>Nouvel article</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="flex flex-col gap-3">
                        <Input placeholder="Titre" value={title} onChange={(e) => setTitle(e.target.value)} />
                        <Input placeholder="Slug (optionnel)" value={slug} onChange={(e) => setSlug(e.target.value)} />
                        <Input placeholder="Résumé" value={summary} onChange={(e) => setSummary(e.target.value)} />
                        <textarea
                            className="p-2 border rounded"
                            placeholder="Contenu (texte brut)"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        <div className="flex gap-2">
                            <Button type="submit">Créer (brouillon)</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
