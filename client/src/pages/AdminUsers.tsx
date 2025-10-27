import React, { useState } from 'react';
import { trpc } from '../lib/trpc';

const ROLE_OPTIONS = [
    'user',
    'editor',
    'admin',
    'redacteur_en_chef',
    'directeur_de_publication',
    'secretaire',
    'journaliste',
];

export default function AdminUsers() {
    const [limit] = useState(100);
    const usersQuery = trpc.system.listUsers.useQuery({ limit });
    const promote = trpc.system.promoteUser.useMutation();

    const onChangeRole = async (openId: string, role: string) => {
        try {
            await promote.mutateAsync({ openId, role });
            // refetch
            usersQuery.refetch();
            alert('Rôle mis à jour');
        } catch (e) {
            console.error(e);
            alert('Erreur lors de la mise à jour');
        }
    };

    if (usersQuery.isLoading) return <div>Chargement...</div>;
    if (usersQuery.error) return <div>Erreur: {String(usersQuery.error.message)}</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Administration des utilisateurs</h1>
            <table className="w-full table-auto border-collapse">
                <thead>
                    <tr>
                        <th className="text-left p-2">ID</th>
                        <th className="text-left p-2">openId</th>
                        <th className="text-left p-2">Nom</th>
                        <th className="text-left p-2">Email</th>
                        <th className="text-left p-2">Rôle</th>
                        <th className="text-left p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {usersQuery.data?.map((u: any) => (
                        <tr key={u.id} className="border-t">
                            <td className="p-2 align-top">{u.id}</td>
                            <td className="p-2 align-top break-words max-w-xs">{u.openId}</td>
                            <td className="p-2 align-top">{u.name ?? '-'}</td>
                            <td className="p-2 align-top">{u.email ?? '-'}</td>
                            <td className="p-2 align-top">{u.role}</td>
                            <td className="p-2 align-top">
                                <select
                                    defaultValue={u.role}
                                    onChange={(e) => onChangeRole(u.openId, e.target.value)}
                                    className="border px-2 py-1 mr-2"
                                >
                                    {ROLE_OPTIONS.map((r) => (
                                        <option key={r} value={r}>
                                            {r}
                                        </option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
