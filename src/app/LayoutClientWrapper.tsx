// "use client";

// import { SessionProvider } from "next-auth/react";
// import { ThemeProvider } from "@mui/material/styles";
// import CssBaseline from "@mui/material/CssBaseline";
// import Header from "../Components/Header";
// import Footer from "../Components/Footer";
// import ReduxProvider from "../store/redux-provider";
// import theme from "../theme";
// import { Grid, Toolbar } from "@mui/material";
// import { Session } from "next-auth";
// import ScrollToTop from "../Components/ReusableComponents/ScrollToTop";
// import NetworkStatusModal from "../Components/ReusableComponents/NetworkStatus";

// // const LayoutClientWrapper = ({
// //     children,
// //     session,
// // }: {
// //     children: React.ReactNode;
// //     session: Session | null;
// // }) => {
// //     return (
// //         <SessionProvider session={session}>
// //             <ThemeProvider theme={theme}>
// //                 <CssBaseline />
// //                 <NetworkStatusModal />
// //                 <ReduxProvider>
// //                     <Header />
// //                     <Toolbar />
// //                     <Grid
// //                         sx={{
// //                             marginLeft: { xs: "5px", md: "20px" },
// //                             padding: "10px",
// //                             backgroundColor: "#ffffff",
// //                             minHeight: "90vh",
// //                         }}
// //                     >
// //                         <ScrollToTop />
// //                         {children}
// //                     </Grid>
// //                     <Footer />
// //                 </ReduxProvider>
// //             </ThemeProvider>
// //         </SessionProvider>
// //     );
// // };

// // export default LayoutClientWrapper;

// const LayoutClientWrapper = ({
//     children,
// }: {
//     children: React.ReactNode;
// }) => {
//     return (
//         <SessionProvider>
//             <ThemeProvider theme={theme}>
//                 <CssBaseline />
//                 <NetworkStatusModal />
//                 <ReduxProvider>
//                     <Header />
//                     <Toolbar />
//                     <Grid
//                         sx={{
//                             marginLeft: { xs: "5px", md: "20px" },
//                             padding: "10px",
//                             backgroundColor: "#ffffff",
//                             minHeight: "90vh",
//                         }}
//                     >
//                         <ScrollToTop />
//                         {children}
//                     </Grid>
//                     <Footer />
//                 </ReduxProvider>
//             </ThemeProvider>
//         </SessionProvider>
//     );
// };

// export default LayoutClientWrapper;


"use client";

import { SessionProvider } from "next-auth/react";
import type { Session } from "next-auth";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import ReduxProvider from "../store/redux-provider";
import { Grid, Toolbar } from "@mui/material";
import ScrollToTop from "../Components/ReusableComponents/ScrollToTop";
import NetworkStatusModal from "../Components/ReusableComponents/NetworkStatus";

interface LayoutClientWrapperProps {
    children: React.ReactNode;
    session: Session | null;
}

export default function LayoutClientWrapper({
    children,
    session,
}: LayoutClientWrapperProps) {
    return (
        <SessionProvider session={session}>
            <NetworkStatusModal />
            <ReduxProvider>
                <Header />
                <Toolbar />
                <Grid
                    sx={{
                        marginLeft: { xs: "5px", md: "20px" },
                        padding: "10px",
                        backgroundColor: "#ffffff",
                        minHeight: "90vh",
                    }}
                >
                    <ScrollToTop />
                    {children}
                </Grid>
                <Footer />
            </ReduxProvider>
        </SessionProvider>
    );
}
