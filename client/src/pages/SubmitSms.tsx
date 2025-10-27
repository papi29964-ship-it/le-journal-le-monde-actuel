import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SubmitSms() {
    const [from, setFrom] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/sms/inbound", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify({ from, message }),
            });

            if (!res.ok) throw new Error("Failed to send");
            alert("Soumission reçue — merci !");
            setFrom("");
            setMessage("");
        } catch (err) {
            console.error(err);
            alert("Erreur lors de l'envoi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle>Soumettre par SMS/USSD</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                        <Input placeholder="Votre numéro (ex: +221...)" value={from} onChange={(e) => setFrom((e.target as HTMLInputElement).value)} />
                        <textarea
                            className="p-2 border rounded"
                            placeholder="Message (format: TITRE|CONTENU|CATID optionnel)"
                            value={message}
                            onChange={(e) => setMessage((e.target as HTMLTextAreaElement).value)}
                        />
                        <div className="flex gap-2">
                            <Button type="submit" disabled={loading || !from || !message}>
                                Envoyer
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
