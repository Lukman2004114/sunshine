import React from 'react';
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

export function FaqsSection() {
	return (
		<section className="py-24 px-4">
			<div className="mx-auto w-full max-w-3xl space-y-10">
				<div className="flex flex-col items-center text-center space-y-4">
					<Badge variant="outline">FAQ</Badge>
					<h2 className="text-3xl font-bold tracking-tight md:text-4xl">Frequently Asked Questions</h2>
					<p className="text-muted-foreground max-w-2xl">
						Everything you need to know about VEYRON ONE. Can't find your answer? Reach out to our team.
					</p>
				</div>
				<Accordion
					type="single"
					collapsible
					className="bg-card w-full -space-y-px rounded-lg"
					defaultValue="item-1"
				>
					{questions.map((item) => (
						<AccordionItem
							value={item.id}
							key={item.id}
							className="relative border-x first:rounded-t-lg first:border-t last:rounded-b-lg last:border-b"
						>
							<AccordionTrigger className="px-4 py-4 text-[15px] leading-6 hover:no-underline">
								{item.title}
							</AccordionTrigger>
							<AccordionContent className="text-muted-foreground pb-4 px-4">
								{item.content}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
				<p className="text-muted-foreground text-center">
					Can't find what you're looking for? Contact our{' '}
					<a href="#" className="text-foreground font-medium hover:underline">
						customer support team
					</a>
				</p>
			</div>
		</section>
	);
}

const questions = [
	{
		id: 'item-1',
		title: 'What is VEYRON ONE?',
		content:
			'VEYRON ONE is our general-purpose humanoid robot designed for industrial, logistics, and enterprise environments. Standing 175 cm tall at 62 kg, it delivers 43 degrees of freedom, a 10-hour battery runtime, and 800 TOPS of onboard AI compute — performing assembly, material handling, quality inspection, and more wherever humans currently work.',
	},
	{
		id: 'item-2',
		title: 'Do I need to modify my facility to deploy VEYRON?',
		content:
			'No. VEYRON ONE is designed to operate in environments built for humans. It uses standard doorways, navigates stairs, and works with your existing tools and workstations. No conveyors, no safety cages, no infrastructure redesign required. Most customers are running production tasks within 72 hours of delivery.',
	},
	{
		id: 'item-3',
		title: 'How does VEYRON learn new tasks?',
		content:
			'Through VeyronMind™, our onboard Vision-Language-Action AI model. Give VEYRON a natural language instruction, demonstrate the task on video once, and it replicates the skill autonomously — then pushes that learned capability to every unit in your fleet via over-the-air update. No robotics engineers or custom programming needed.',
	},
	{
		id: 'item-4',
		title: 'What are the pricing options?',
		content:
			'VEYRON ONE is available for $49,900 outright, or $1,299/month under our RaaS (Robot-as-a-Service) plan which includes software updates, remote monitoring, and full hardware warranty. VEYRON LITE starts at $28,500 / $849/month, and VEYRON HOME is available at $19,900 or $399/month for consumer and eldercare use.',
	},
	{
		id: 'item-5',
		title: 'How long does VEYRON operate on a single charge?',
		content:
			'VEYRON ONE delivers 10 hours of runtime per charge under standard shift conditions. With hot-swappable battery packs — swappable in under 4 minutes — you can sustain up to 22 hours of operation per day, enabling continuous multi-shift coverage without downtime.',
	},
	{
		id: 'item-6',
		title: 'Is VEYRON safe to work alongside humans?',
		content:
			'Yes. VEYRON uses force-control actuation throughout its body — it yields on unexpected contact rather than pushing through. No safety cages are required. Every unit includes configurable safety zones, proximity detection, and emergency stops certified to ISO 10218-1. Noise output is under 28 dB, quieter than a standard office printer.',
	},
	{
		id: 'item-7',
		title: 'Which industries is VEYRON currently deployed in?',
		content:
			'Current deployments span automotive manufacturing, electronics assembly, warehouse logistics, pharmaceutical handling, and eldercare. Our fastest-growing segment is mid-market logistics — companies operating 1–10 facilities that need flexible automation without the cost or complexity of fixed robotic installations.',
	},
];
