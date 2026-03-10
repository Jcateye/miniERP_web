'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    PieChart,
    ClipboardList,
    ShoppingCart,
    Truck,
    Package,
    Wrench,
    Receipt,
    FileCheck,
    BarChart,
    Settings,
    ChevronDown,
    Factory,
    CircleDollarSign
} from 'lucide-react';

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname();
    const isSkuActive = pathname.startsWith('/sku') || pathname.startsWith('/masterdata');
    const isPoActive = pathname.startsWith('/po');
    const isSoActive = pathname.startsWith('/so');
    const isInvActive = pathname.startsWith('/inv') || pathname.startsWith('/grn') || pathname.startsWith('/out');
    const isMfgActive = pathname.startsWith('/mfg');
    const isFinActive = pathname.startsWith('/fin');
    const isMasterDataActive = pathname.startsWith('/masterdata');

    return (
        <aside className={`bg-sidebar text-sidebar-foreground h-full overflow-y-auto flex flex-col py-7 px-5 ${className}`}>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
                <div className="w-2.5 h-2.5 bg-primary" />
                <span className="font-['var(--font-space-grotesk)'] font-bold text-base tracking-[2px]">
                    MINIERP
                </span>
            </div>

            {/* Nav Menu */}
            <nav className="flex-1 flex flex-col gap-[2px]">
                <Link
                    href="/"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${pathname === '/' ? 'bg-sidebar-hover text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <PieChart className="w-5 h-5" />
                    <span className="text-sm font-medium">工作台</span>
                </Link>

                <div className="h-[1px] bg-sidebar-border w-full my-2" />

                {/* Master Data / 主数据 */}
                <div className="flex flex-col">
                    <Link
                        href="/sku/overview"
                        className={`group flex items-center justify-between px-3 py-2.5 rounded-sm transition-colors ${isSkuActive ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-3.5">
                            <ClipboardList className="w-5 h-5" />
                            <span className="text-sm font-medium">主数据</span>
                        </div>
                        <ChevronDown className="w-4 h-4 opacity-50" />
                    </Link>

                    {/* Sub menu inside 主数据 */}
                    {true && (
                        <div className="flex flex-col ml-8 mt-1 gap-1">
                            <Link
                                href="/sku"
                                className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/sku' || pathname === '/sku/overview' || pathname === '/sku/detail' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                    }`}
                            >
                                SKU 管理
                            </Link>
                            <Link
                                href="/masterdata/customers"
                                className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/masterdata/customers' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                    }`}
                            >
                                客户管理
                            </Link>
                            <Link
                                href="/masterdata/suppliers"
                                className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/masterdata/suppliers' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                    }`}
                            >
                                供应商管理
                            </Link>
                            <Link
                                href="/settings/master"
                                className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/settings/master' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                    }`}
                            >
                                基础数据
                            </Link>
                        </div>
                    )}
                </div>

                <Link
                    href="/po/overview"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${isPoActive ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <ShoppingCart className="w-5 h-5" />
                    <span className="text-sm font-medium">采购管理</span>
                </Link>
                {isPoActive && (
                    <div className="flex flex-col ml-8 mt-1 gap-1">
                        <Link
                            href="/po/overview"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/po/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            采购概览
                        </Link>
                        <Link
                            href="/po"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/po' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            采购单管理
                        </Link>
                    </div>
                )}

                <Link
                    href="/so/overview"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${isSoActive ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <Truck className="w-5 h-5" />
                    <span className="text-sm font-medium">销售管理</span>
                </Link>
                {isSoActive && (
                    <div className="flex flex-col ml-8 mt-1 gap-1">
                        <Link
                            href="/so/overview"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/so/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            销售概览
                        </Link>
                        <Link
                            href="/so/quote"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/so/quote' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            报价管理
                        </Link>
                        <Link
                            href="/so"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/so' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            销售订单管理
                        </Link>
                        <Link
                            href="/so/ship"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/so/ship' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            发运管理
                        </Link>
                    </div>
                )}

                <Link
                    href="/inv/overview"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${isInvActive ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <Package className="w-5 h-5" />
                    <span className="text-sm font-medium">库存中心</span>
                </Link>
                {isInvActive && (
                    <div className="flex flex-col ml-8 mt-1 gap-1">
                        <Link
                            href="/inv/overview"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/inv/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            库存概览
                        </Link>
                        <Link
                            href="/inv/balance"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/inv/balance' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            库存余额
                        </Link>
                        <Link
                            href="/inv/stocktake"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/inv/stocktake' || pathname === '/inv/new-stocktake' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            盘点管理
                        </Link>
                        <Link
                            href="/grn"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname.startsWith('/grn') ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            GRN入库过账
                        </Link>
                        <Link
                            href="/out"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname.startsWith('/out') ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            OUT出库过账
                        </Link>
                    </div>
                )}

                {/* Manufacturing */}
                <Link
                    href="/mfg/overview"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${isMfgActive ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <Factory className="w-5 h-5" />
                    <span className="text-sm font-medium">制造管理</span>
                </Link>
                {isMfgActive && (
                    <div className="flex flex-col ml-8 mt-1 gap-1">
                        <Link
                            href="/mfg/overview"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/mfg/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            制造概览
                        </Link>
                        <Link
                            href="/mfg"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/mfg' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            (更多模块开发中)
                        </Link>
                    </div>
                )}

                {/* Finance */}
                <Link
                    href="/fin/overview"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${isFinActive ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <CircleDollarSign className="w-5 h-5" />
                    <span className="text-sm font-medium">财务管理</span>
                </Link>
                {isFinActive && (
                    <div className="flex flex-col ml-8 mt-1 gap-1">
                        <Link
                            href="/fin/overview"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/fin/overview' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            财务概览
                        </Link>
                        <Link
                            href="/fin/invoice"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/fin/invoice' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            发票管理
                        </Link>
                        <Link
                            href="/fin/voucher"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/fin/voucher' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            会计凭证
                        </Link>
                    </div>
                )}

                <div className="h-[1px] bg-sidebar-border w-full my-2" />

                <Link
                    href="/masterdata/user"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${isMasterDataActive ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <Settings className="w-5 h-5" />
                    <span className="text-sm font-medium">设置协同</span>
                </Link>
                {isMasterDataActive && (
                    <div className="flex flex-col ml-8 mt-1 gap-1">
                        <Link
                            href="/masterdata/user"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/masterdata/user' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            用户管理
                        </Link>
                        <Link
                            href="/masterdata/org"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/masterdata/org' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            组织管理
                        </Link>
                        <Link
                            href="/masterdata/bom"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/masterdata/bom' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            BOM清单
                        </Link>
                        <Link
                            href="/masterdata/warehouse"
                            className={`px-3 py-2 text-sm rounded-sm transition-colors ${pathname === '/masterdata/warehouse' ? 'bg-sidebar-hover text-sidebar-foreground' : 'text-muted hover:text-sidebar-foreground'
                                }`}
                        >
                            仓库管理
                        </Link>
                    </div>
                )}
                <Link
                    href="/rpt"
                    className="group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground"
                >
                    <BarChart className="w-5 h-5" />
                    <span className="text-sm font-medium">报表中心</span>
                </Link>
                <Link
                    href="/apv"
                    className="group flex items-center justify-between px-3 py-2.5 rounded-sm transition-colors text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground"
                >
                    <div className="flex items-center gap-3.5">
                        <FileCheck className="w-5 h-5" />
                        <span className="text-sm font-medium">审批中心</span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] flex items-center justify-center">
                        2
                    </div>
                </Link>

                <div className="flex-1" />

                <div className="h-[1px] bg-sidebar-border w-full my-2" />
                <Link
                    href="/settings"
                    className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-sm transition-colors ${pathname === '/settings' ? 'text-primary' : 'text-muted hover:bg-sidebar-hover hover:text-sidebar-foreground'
                        }`}
                >
                    <Settings className="w-5 h-5" />
                    <span className="text-sm font-medium">基础设置</span>
                </Link>
            </nav>
        </aside>
    );
}
