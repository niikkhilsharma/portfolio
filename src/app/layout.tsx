import Navbar from '@/components/navbar'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { DATA } from '@/data/resume'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { FlickeringGrid } from '@/components/magicui/flickering-grid'
import { MicrosoftClarity } from '@/components/Microsoft Clarity/microsoft-clarity'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const geist = Geist({
	subsets: ['latin'],
	variable: '--font-sans',
	weight: ['400', '500', '600', '700'],
	display: 'swap',
})

const geistMono = Geist_Mono({
	subsets: ['latin'],
	weight: ['300', '400', '500', '600', '700'],
	variable: '--font-mono',
	display: 'swap',
})

const keyWordRichTitle = DATA.name + ' | Frontend Engineer | React, Next.js, TypeScript'
const ProdUrl = process.env.NEXT_PUBLIC_PROD_CUSTOM_DOMAIN_URL || 'https://www.itsnikhil.in'

export const metadata: Metadata = {
	metadataBase: new URL(DATA.url),
	title: {
		default: keyWordRichTitle,
		template: `%s | ${keyWordRichTitle}`,
	},
	description: DATA.description,
	openGraph: {
		title: keyWordRichTitle,
		description: DATA.description,
		url: DATA.url,
		siteName: keyWordRichTitle,
		locale: 'en_US',
		type: 'website',
		images: [{ url: ProdUrl + '/og-image.png', width: 1512, height: 1606 }],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	twitter: {
		title: keyWordRichTitle,
		card: 'summary_large_image',
		description: `${DATA.description}`,
		images: [`${ProdUrl}/og-image.png`],
	},
	verification: {
		google: '',
		yandex: '',
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={cn('min-h-screen bg-background font-sans antialiased relative', geist.variable, geistMono.variable)}>
				<ThemeProvider attribute="class" defaultTheme="light">
					<TooltipProvider delayDuration={0}>
						<div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
							<FlickeringGrid
								className="h-full w-full"
								squareSize={2}
								gridGap={2}
								style={{
									maskImage: 'linear-gradient(to bottom, black, transparent)',
									WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
								}}
							/>
						</div>
						<div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">{children}</div>
						<Analytics />
						<SpeedInsights />
						<MicrosoftClarity />
						<Navbar />
						<Toaster />
					</TooltipProvider>
				</ThemeProvider>
			</body>
		</html>
	)
}
