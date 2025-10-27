import React from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EditorIndex() {
    const { data: drafts } = trpc.articles.list.useQuery({ limit: 50, offset: 0 });

    return (
        <div className="container mx-auto p-4">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">Espace éditorial</h1>
                <Link href="/editor/new">
                    <Button>Nouvel article</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {(drafts || []).map((a: any) => (
                    <Card key={a.id}>
                        <CardHeader>
                            <CardTitle>{a.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="text-sm text-gray-600">{a.summary}</div>
                                    <div className="text-xs text-gray-500">{a.status || "unknown"}</div>
                                </div>
                                <div className="flex gap-2">
                                    <Link href={`/editor/${a.id}`}>
                                        <Button variant="outline">Éditer</Button>
                                    </Link>
                                    <Link href={`/article/${a.slug}`}>
                                        <Button>Voir</Button>
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
