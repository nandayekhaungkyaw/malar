
type Props ={
    children: React.ReactNode;
}

export default function Authlayout({children}:Props){
    return(
        <section id="auto-layout" className="min-h-svh  flex   items-center justify-center">
            <div className="flex w-full p-8 rounded shadow-md  max-w-md">
                {children}
            </div>
        </section>
    )
}