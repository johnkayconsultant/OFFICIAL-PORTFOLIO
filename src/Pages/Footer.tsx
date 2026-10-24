
import website_logo from "@/assets/website_logo.png";


const Footer = () => {

    const footerLink={
     Quicklink:[
      {label:"Home", href:"#home"},
      {label:"About", href:"#about"},
      {label:"Services", href:"#services"},      
      {label:"Skills", href:"#skill"},
      {label:"Contact", href:"#contact"},
    ],

    Myexpert:[       
      {label:"FRONT-END DEVELOPER"},
      {label:"BACK-END DEVELOPER"},
      {label:"WEB DEVELOPER"},
      {label:"CAC REGISTRATION CONSULTANT"},
    ]
    }
  const currentYear= new Date() .getFullYear();

  return (
   <footer className="bg-gray-300 ">
    <div className='py-15 px-5 md:px-10 lg:px-20'>
      <div className="grid grid-col md:grid-cols-2 lg:grid-cols-4">
          {/* logo */}
        <div className="p-5">
         <div className='inline-flex gap-2'>
           <img src={website_logo} alt="logo" className="w-15 h-12"/>
          <span className='text-xl font-bold text-blue-500'>JOHNKAY WEB DEVELOPER</span>
         </div>
         <p className='mt-5'>Building modern, responsive and a user friendly web applications that helps businesses grows.</p>
        </div>
              {/* LINK */}
          <div className='p-5'>
            <h3 className='mb-2 font-extrabold'>QUICK LINK</h3>
            <ul className="space-y-2">
              {footerLink.Quicklink.map((link)=>(
                  <li key={link.label}>
                    <a href={link.href}>
                      {link.label}
                    </a>
                  </li>
              ))}
            </ul>
          </div>

                {/* MY EXPERT */}
            <div className='p-2 py-5'>
              <h3 className="mb-2 font-extrabold">MY EXPERTISE</h3>
              <ul className='space-y-2'>
                {footerLink.Myexpert.map((items)=>(
                  <li key={items.label}>
                    {items.label}               
                  </li>
                ))}
              </ul>
            </div>
              <div className="py-5">
                <h4 className='mb-2 text-white font-bold'>Let's Work Together</h4>
                <p>Have a project in mind? Let's build something great.</p>
              </div>
      </div>
                    {/* bottom   */}
      <div className="border-t border-black mt-12">
        <div className="text-center">
          <p className="mt-5">© {currentYear} JOHNKAY WEB DEVELOPER. All rights reserved.</p>
          <p className='mt-2'>Develop and Design by<span className="font-extrabold">JOHNKAY WEB DEVELOP</span> </p>
        </div>


      </div>

    </div>
    </footer>
  )
}

export default Footer