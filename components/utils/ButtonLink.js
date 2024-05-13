import Link from 'next/link';

const ButtonLink    = ({title, href}) => {

    return (
        <Link
            href={href}
            className=" "
        >
            <button className="bg-dark text-light px-8 py-4 rounded-sm text-lg shadow-lg shadow-dark/40" > {title}</button>
           
        </Link>
    )
}
 
export default ButtonLink  ;