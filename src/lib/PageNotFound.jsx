import { useLocation, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';


export default function PageNotFound({}) {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    const { data: authData, isFetched } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const user = await base44.auth.me();
                return { user, isAuthenticated: true };
            } catch (error) {
                return { user: null, isAuthenticated: false };
            }
        }
    });
    
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[hsl(var(--lotus-white))] font-body">
            <div className="max-w-md w-full">
                <div className="text-center space-y-6">
                    {/* 404 Error Code */}
                    <div className="space-y-4">
                        <h1 className="font-display text-7xl font-normal text-night-sky tabular-nums">404</h1>
                        <div className="h-px w-16 bg-golden-amber mx-auto"></div>
                    </div>
                    
                    {/* Main Message */}
                    <div className="space-y-3">
                        <h2 className="font-display text-2xl font-normal text-foreground">
                            Page not found
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                            There is no page at <span className="text-foreground">"{pageName}"</span>.
                        </p>
                    </div>
                    
                    {/* Admin Note */}
                    {isFetched && authData.isAuthenticated && authData.user?.role === 'admin' && (
                        <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-forest-ink/10 text-left space-y-1">
                            <p className="text-sm font-bold text-foreground">Admin note</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                This page has not been implemented yet. Ask for it in the Base44 editor.
                            </p>
                        </div>
                    )}
                    
                    {/* Action Button */}
                    <div className="pt-6">
                        <Link to="/" className="btn-night px-6 py-3 rounded-md">
                            Go home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
