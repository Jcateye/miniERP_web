'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ClipboardCheck,
    ClipboardList,
    ShoppingCart,
    Truck,
    Package,
    Factory,
    CircleDollarSign,
    Settings,
    ChevronDown,
    BarChart3,
    Cog
} from 'lucide-react';

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname();

    // Safety check for pathname as it can be null during SSR or initial hydration
    const safePathname = pathname || '';

    const [isMasterDataActive, setIsMasterDataActive] = React.useState(safePathname.startsWith('/masterdata') || safePathname.startsWith('/sku'));
    const [isPoActive, setIsPoActive] = React.useState(safePathname.startsWith('/po'));
    const [isSoActive, setIsSoActive] = React.useState(safePathname.startsWith('/so'));
    const [isInvActive, setIsInvActive] = React.useState(safePathname.startsWith('/inv') || safePathname.startsWith('/grn') || safePathname.startsWith('/out'));
    const [isMfgActive, setIsMfgActive] = React.useState(safePathname.startsWith('/mfg'));
    const [isFinActive, setIsFinActive] = React.useState(safePathname.startsWith('/fin'));

    // Update state when pathname changes to keep menus open during navigation
    React.useEffect(() => {
        if (safePathname.startsWith('/masterdata') || safePathname.startsWith('/sku')) setIsMasterDataActive(true);
        if (safePathname.startsWith('/po')) setIsPoActive(true);
        if (safePathname.startsWith('/so')) setIsSoActive(true);
        if (safePathname.startsWith('/inv') || safePathname.startsWith('/grn') || safePathname.startsWith('/out')) setIsInvActive(true);
        if (safePathname.startsWith('/mfg')) setIsMfgActive(true);
        if (safePathname.startsWith('/fin')) setIsFinActive(true);
    }, [safePathname]);

    return (
        <aside className={`bg-sidebar text-sidebar-foreground h-full overflow-y-auto flex flex-col py-7 px-5 ${className}`}>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
                <div className="w-2.5 h-2.5 bg-primary" />
                <span className="font-['var(--font-space-grotesk)'] font-bold text-base tracking-[2px]">
                    MINIERP
                </span>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 flex flex-col gap-1 px-2 pt-4">
                <Link
                    href="/dashboard"
                    className={`flex items-center gap-3 px-3 py-2 rounded-sm transition-colors ${safePathname === '/dashboard' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                        }`}
                >
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="font-bold">工作台</span>
                </Link>

                <Link
                    href="/approval"
                    className={`flex items-center justify-between px-3 py-2 rounded-sm transition-colors ${safePathname === '/approval' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                        }`}
                >
                    <div className="flex items-center gap-3">
                        <ClipboardCheck className="w-5 h-5" />
                        <span className="font-bold">审批中心</span>
                    </div>
                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">8</span>
                </Link>

                <div className="h-[1px] bg-sidebar-border w-full my-4" />

                {/* Master Data / 主数据 */}
                <div>
                    <button
                        onClick={() => setIsMasterDataActive(!isMasterDataActive)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm transition-colors ${isMasterDataActive ? 'bg-sidebar-hover/50 text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <ClipboardList className="w-5 h-5" />
                            <span className="font-bold uppercase tracking-wider">主数据</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isMasterDataActive ? 'rotate-180' : ''}`} />
                    </button>

                    {isMasterDataActive && (
                        <div className="flex flex-col gap-1 pl-11 mt-1 pr-2">
                            <Link href="/sku" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname.startsWith('/sku') ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>物料 SKU</Link>
                            <Link href="/masterdata/user" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/masterdata/user' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>用户管理</Link>
                            <Link href="/masterdata/roles" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/masterdata/roles' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>角色权限</Link>
                            <Link href="/masterdata/org" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/masterdata/org' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>组织架构</Link>
                            <Link href="/masterdata/customers" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/masterdata/customers' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>客户管理</Link>
                            <Link href="/masterdata/suppliers" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/masterdata/suppliers' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>供应商管理</Link>
                            <Link href="/masterdata/bom" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/masterdata/bom' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>BOM 列表</Link>
                            <Link href="/masterdata/warehouse" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/masterdata/warehouse' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>仓库管理</Link>
                        </div>
                    )}
                </div>

                {/* Purchase Management */}
                <div>
                    <button
                        onClick={() => setIsPoActive(!isPoActive)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm transition-colors ${isPoActive ? 'bg-sidebar-hover/50 text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="font-bold uppercase tracking-wider">采购管理</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isPoActive ? 'rotate-180' : ''}`} />
                    </button>
                    {isPoActive && (
                        <div className="flex flex-col gap-1 pl-11 mt-1 pr-2">
                            <Link href="/po/overview" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/po/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>采购概览</Link>
                            <Link href="/po" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/po' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>采购单管理</Link>
                        </div>
                    )}
                </div>

                {/* Sales Management */}
                <div>
                    <button
                        onClick={() => setIsSoActive(!isSoActive)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm transition-colors ${isSoActive ? 'bg-sidebar-hover/50 text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <Truck className="w-5 h-5" />
                            <span className="font-bold uppercase tracking-wider">销售管理</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isSoActive ? 'rotate-180' : ''}`} />
                    </button>
                    {isSoActive && (
                        <div className="flex flex-col gap-1 pl-11 mt-1 pr-2">
                            <Link href="/so/overview" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/so/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>销售概览</Link>
                            <Link href="/so/quote" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/so/quote' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>报价管理</Link>
                            <Link href="/so" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/so' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>销售订单管理</Link>
                            <Link href="/so/ship" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/so/ship' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>发运记录</Link>
                        </div>
                    )}
                </div>

                {/* Inventory Center */}
                <div>
                    <button
                        onClick={() => setIsInvActive(!isInvActive)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm transition-colors ${isInvActive ? 'bg-sidebar-hover/50 text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <Package className="w-5 h-5" />
                            <span className="font-bold uppercase tracking-wider">库存中心</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isInvActive ? 'rotate-180' : ''}`} />
                    </button>
                    {isInvActive && (
                        <div className="flex flex-col gap-1 pl-11 mt-1 pr-2">
                            <Link href="/inv/overview" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/inv/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>库存概览</Link>
                            <Link href="/inv/balance" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/inv/balance' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>库存余额</Link>
                            <Link href="/inv/grn" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/inv/grn' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>收货记录</Link>
                            <Link href="/inv/ledger" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/inv/ledger' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>库存流水</Link>
                            <Link href="/inv/adjustment" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/inv/adjustment' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>库存调整</Link>
                            <Link href="/inv/restock" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/inv/restock' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>补货建议</Link>
                            <Link href="/inv/stocktake" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/inv/stocktake' || safePathname === '/inv/new-stocktake' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>盘点管理</Link>
                        </div>
                    )}
                </div>

                {/* Manufacturing */}
                <div>
                    <button
                        onClick={() => setIsMfgActive(!isMfgActive)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm transition-colors ${isMfgActive ? 'bg-sidebar-hover/50 text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <Factory className="w-5 h-5" />
                            <span className="font-bold uppercase tracking-wider">制造管理</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isMfgActive ? 'rotate-180' : ''}`} />
                    </button>
                    {isMfgActive && (
                        <div className="flex flex-col gap-1 pl-11 mt-1 pr-2">
                            <Link href="/mfg/overview" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/mfg/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>制造概览</Link>
                            <Link href="/mfg/orders" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/mfg/orders' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>生产订单</Link>
                            <Link href="/mfg/qc" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/mfg/qc' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>质检记录</Link>
                        </div>
                    )}
                </div>

                {/* Finance Center */}
                <div>
                    <button
                        onClick={() => setIsFinActive(!isFinActive)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-sm transition-colors ${isFinActive ? 'bg-sidebar-hover/50 text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <CircleDollarSign className="w-5 h-5" />
                            <span className="font-bold uppercase tracking-wider">财务中心</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isFinActive ? 'rotate-180' : ''}`} />
                    </button>
                    {isFinActive && (
                        <div className="flex flex-col gap-1 pl-11 mt-1 pr-2">
                            <Link href="/fin/overview" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>财务概览</Link>
                            <Link href="/fin/invoice" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/invoice' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>发票管理</Link>
                            <Link href="/fin/voucher" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/voucher' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>记账凭证</Link>
                            <Link href="/fin/collection" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/collection' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>收款记录</Link>
                            <Link href="/fin/payment" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/payment' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>付款记录</Link>
                            <Link href="/fin/accounts" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/accounts' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>会计科目</Link>
                            <Link href="/fin/cost-center" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/cost-center' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>成本中心</Link>
                            <Link href="/fin/budget" className={`px-3 py-2 text-sm rounded-sm transition-colors ${safePathname === '/fin/budget' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'}`}>预算管理</Link>
                        </div>
                    )}
                </div>

                <Link
                    href="/rpt"
                    className={`flex items-center gap-3 px-3 py-2 rounded-sm transition-colors ${safePathname === '/rpt' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                        }`}
                >
                    <BarChart3 className="w-5 h-5" />
                    <span className="font-bold">报表中心</span>
                </Link>

                <div className="flex-1" />

                <div className="h-[1px] bg-sidebar-border w-full my-2" />
                <Link
                    href="/settings"
                    className={`flex items-center gap-3 px-3 py-2 rounded-sm transition-colors ${safePathname === '/settings' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                        }`}
                >
                    <Settings className="w-5 h-5" />
                    <span className="font-bold">系统设置</span>
                </Link>
            </nav>
        </aside>
    );
}
