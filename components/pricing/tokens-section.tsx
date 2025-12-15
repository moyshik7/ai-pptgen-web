"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { TOKEN_PRICE } from "@/lib/pricing"
import Link from "next/link"
import { Zap, Check } from "lucide-react"

export function TokensSection() {
    const [tokenAmount, setTokenAmount] = useState(50)

    const totalPrice = tokenAmount * TOKEN_PRICE

    const features = [
        "Persistent tokens that never expire",
        "Use anytime for additional presentations",
        "Works with any plan (Free, Pro, Ultra)",
        "Ultra plan users can use via API",
        "No renewal required - one-time purchase",
        "Stackable - buy more tokens whenever needed",
    ]

    return (
        <div className="mt-20">
            <div className="text-center mb-12">
                <h2 className="text-2xl font-bold sm:text-3xl">
                    Need More Tokens?
                </h2>
                <p className="mt-2 text-muted-foreground">
                    Get additional tokens at ৳{TOKEN_PRICE} per token for unlimited flexibility
                </p>
            </div>

            <Card className="overflow-hidden border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50">
                <CardContent className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
                        {/* Left Side - Information */}
                        <div className="p-8 lg:p-12 flex flex-col justify-center">
                            <div className="mb-8">
                                <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-3">
                                    Get More Tokens
                                </p>
                                <p className="text-sm text-gray-600 mb-2">At just</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl lg:text-6xl font-bold text-gray-900">
                                        {TOKEN_PRICE}
                                    </span>
                                    <span className="text-2xl font-semibold text-gray-700">৳/token</span>
                                </div>
                            </div>

                            {/* Features List */}
                            <div className="space-y-3">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-gray-700">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side - Purchase Section */}
                        <div className="p-8 lg:p-12 bg-white border-l-0 lg:border-l-2 border-orange-200 flex flex-col justify-center">
                            {/* Token Amount Display */}
                            <div className="mb-8">
                                <label className="block text-sm font-semibold text-gray-700 mb-4">
                                    Select Amount
                                </label>
                                <div className="text-center mb-4">
                                    <div className="text-5xl font-bold text-orange-600">
                                        {tokenAmount.toLocaleString()}
                                    </div>
                                    <div className="text-sm text-gray-600 mt-1">
                                        tokens
                                    </div>
                                </div>

                                {/* Slider */}
                                <Slider
                                    value={[tokenAmount]}
                                    onValueChange={(value) => setTokenAmount(value[0])}
                                    min={30}
                                    max={1000}
                                    step={1}
                                    className="w-full mb-3"
                                />

                                <div className="flex justify-between text-xs text-gray-600">
                                    <span>30</span>
                                    <span>1,000</span>
                                </div>
                            </div>

                            {/* Price Breakdown */}
                            <div className="rounded-lg bg-orange-50 border border-orange-100 p-4 mb-6">
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Price per token:</span>
                                        <span className="font-semibold">৳{TOKEN_PRICE}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Quantity:</span>
                                        <span className="font-semibold">{tokenAmount.toLocaleString()}</span>
                                    </div>
                                    <div className="border-t border-orange-200 pt-2 flex justify-between">
                                        <span className="font-semibold text-gray-900">Total:</span>
                                        <span className="text-lg font-bold text-orange-600">
                                            ৳{totalPrice.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <Button
                                size="lg"
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white gap-2 mb-3"
                                asChild
                            >
                                <Link href={`/upgrade?type=tokens&amount=${tokenAmount}`}>
                                    <Zap className="h-4 w-4" />
                                    Buy {tokenAmount.toLocaleString()} Tokens
                                </Link>
                            </Button>

                            <p className="text-center text-xs text-gray-600">
                                for ৳{totalPrice.toLocaleString()}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
