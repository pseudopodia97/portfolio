import { ReactNode } from "react";

const ContentContainer = ({children}: Readonly<{children: ReactNode}>) => {
    return <main id="main">{children}</main>;
}

export default ContentContainer;
