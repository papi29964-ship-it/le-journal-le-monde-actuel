import * as React from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
    items: Array<{
        label: string;
        href?: string;
    }>;
}

export function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
            <ol className="flex items-center space-x-2">
                {items.map((item, index) => (
                    <li key={index} className="flex items-center">
                        {index > 0 && (
                            <ChevronRight className="mx-2 h-4 w-4 text-gray-400" aria-hidden="true" />
                        )}
                        {item.href ? (
                            <Link href={item.href}>
                                <a className="hover:text-primary transition-colors">
                                    {item.label}
                                </a>
                            </Link>
                        ) : (
                            <span className="text-gray-900">{item.label}</span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}