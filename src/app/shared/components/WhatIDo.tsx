import Image from "next/image";
import Container from "./Container";

const tools = [
  { src: "/javascript.svg", name: "JavaScript" },
  { src: "/typescript.svg", name: "TypeScript" },
  { src: "/angular.svg", name: "Angular" },
  { src: "/react.svg", name: "React" },
  { src: "/nextjs.svg", name: "Next.js" },
  { src: "/figma.svg", name: "Figma" },
  { src: "/git.svg", name: "Git" },
  { src: "/npm.svg", name: "npm" },
  { src: "/rxjs.svg", name: "RxJS" },
  { src: "/aws.svg", name: "AWS" },
];

const WhatIDo = () => {
  return (
		<section className="bg-neutral-900">
			<Container>
				<div className="my-24">
					<h2 className="text-3xl w-full mx-auto text-center text-yellow-400 font-bold mb-8">
						Tools and Technologies <br /> I&apos;m good at
					</h2>
					<ul className="flex flex-wrap justify-center w-full sm:w-1/2 mx-auto gap-6">
						{tools.map((t) => (
							<li key={t.name}>
								<Image src={t.src} alt={t.name} title={t.name} height="50" width="50" />
							</li>
						))}
					</ul>
				</div>
			</Container>
		</section>
  );
};

export default WhatIDo;
