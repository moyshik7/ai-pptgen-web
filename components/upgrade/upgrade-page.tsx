"use client"

import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { PRICING_PLANS, formatPrice } from "@/lib/pricing"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, MessageCircle } from "lucide-react"

const PAYMENT_METHODS = [
    {
        id: "bkash",
        name: "Bkash",
        icon: "🏦",
        color: "from-orange-50 to-orange-100",
        borderColor: "border-orange-200",
    },
    {
        id: "nagad",
        name: "Nagad",
        icon: "💳",
        color: "from-red-50 to-red-100",
        borderColor: "border-red-200",
    },
    {
        id: "rocket",
        name: "Rocket",
        icon: "🚀",
        color: "from-purple-50 to-purple-100",
        borderColor: "border-purple-200",
    },
    {
        id: "card",
        name: "Credit Card",
        icon: "💰",
        color: "from-blue-50 to-blue-100",
        borderColor: "border-blue-200",
    },
]

export function UpgradePage() {
    const searchParams = useSearchParams()
    const planId = searchParams.get("plan") || "pro"
    const [showWhatsAppModal, setShowWhatsAppModal] = useState(false)
    const [selectedPayment, setSelectedPayment] = useState<string | null>(null)

    const plan = PRICING_PLANS[planId as keyof typeof PRICING_PLANS]

    if (!plan) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-bold mb-4">Plan not found</h1>
                    <p className="text-gray-600">The plan you're looking for doesn't exist.</p>
                </div>
            </div>
        )
    }

    const handlePaymentClick = (method: string) => {
        setSelectedPayment(method)
        setShowWhatsAppModal(true)
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-linear-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                        Upgrade to {plan.name}
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">{plan.description}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    {/* Plan Details */}
                    <div className="lg:col-span-2">
                        <Card className="border-2 border-slate-200">
                            <CardHeader>
                                <CardTitle className="text-2xl">{plan.name} Plan</CardTitle>
                                <CardDescription>Here's what you get</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="mb-8">
                                    <div className="flex items-baseline gap-2 mb-2">
                                        <span className="text-4xl font-bold">{formatPrice(plan)}</span>
                                        {plan.period !== "forever" && plan.period !== "one-time" && (
                                            <span className="text-gray-600">{plan.period}</span>
                                        )}
                                        {plan.period === "one-time" && <span className="text-gray-600">one-time</span>}
                                    </div>
                                    <p className="text-gray-600">{plan.description}</p>
                                </div>

                                <div className="space-y-3">
                                    {plan.features.map((feature, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Summary Card */}
                    <div>
                        <Card className="border-2 border-blue-200 bg-blue-50 sticky top-4">
                            <CardHeader>
                                <CardTitle className="text-lg">Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Plan:</span>
                                        <span className="font-semibold">{plan.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Price:</span>
                                        <span className="font-semibold">{formatPrice(plan)}</span>
                                    </div>
                                    {plan.period !== "forever" && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Billing:</span>
                                            <span className="font-semibold">{plan.period}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="border-t border-blue-200 pt-4">
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold">Total:</span>
                                        <span className="text-2xl font-bold text-blue-600">{formatPrice(plan)}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Payment Methods */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold mb-6 text-center">Choose Payment Method</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        {PAYMENT_METHODS.map((method) => (
                            <button
                                key={method.id}
                                onClick={() => handlePaymentClick(method.id)}
                                className={`relative p-6 rounded-lg border-2 transition-all duration-200 transform hover:scale-105 cursor-pointer ${method.color} ${method.borderColor}`}
                            >
                                <div className="text-4xl mb-3 text-center">{method.icon}</div>
                                <div className="text-center">
                                    <h3 className="font-semibold text-gray-900">{method.name}</h3>
                                </div>
                                {selectedPayment === method.id && (
                                    <div className="absolute inset-0 border-2 border-green-500 rounded-lg" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Additional Info */}
                <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6 text-center">
                    <p className="text-gray-700">
                        <span className="font-semibold">📝 Note:</span> Our payment team will process your request
                        within 5 minutes. You'll receive a confirmation email shortly after payment.
                    </p>
                </div>
            </div>

            {/* WhatsApp Contact Modal */}
            <Dialog open={showWhatsAppModal} onOpenChange={setShowWhatsAppModal}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <MessageCircle className="w-6 h-6 text-green-600" />
                            Contact us on WhatsApp
                        </DialogTitle>
                        <DialogDescription>
                            We're ready to help you complete your upgrade!
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <p className="text-sm text-gray-700 mb-4">
                                Click the button below to chat with our support team on WhatsApp. They'll help you complete
                                your payment for the <span className="font-semibold">{plan.name}</span> plan using{" "}
                                <span className="font-semibold">
                                    {PAYMENT_METHODS.find((m) => m.id === selectedPayment)?.name}
                                </span>
                                .
                            </p>
                            <p className="text-xs text-gray-600">
                                Automadet Paymet Gateway is not available yet. So, we are using WhatsApp for now.
                            </p>
                        </div>
                        <Button
                            asChild
                            className="w-full bg-green-600 hover:bg-green-700 text-white"
                            size="lg"
                        >
                            <a
                                href="https://wa.me/8801885596054"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2"
                            >
                                <MessageCircle className="w-5 h-5" />
                                Open WhatsApp
                            </a>
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => setShowWhatsAppModal(false)}
                            className="w-full"
                        >
                            Maybe Later
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
