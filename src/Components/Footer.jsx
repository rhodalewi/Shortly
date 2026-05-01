import { FaFacebookSquare, FaTwitter, FaPinterest, FaInstagram} from "react-icons/fa";

const Footer = () => {
  const socialIcons = [
    { id: 1, icon: <FaFacebookSquare /> },
    { id: 2, icon: <FaTwitter /> },
    { id: 3, icon: <FaPinterest /> },
    { id: 4, icon: <FaInstagram /> },
    
  ]; 

  const navLinks = [
    {
      id: 1,
      title: 'Features',
      subNav: ["Link Shortening", "Branded Links", "Analytics"]
    },
    {
      id: 2,
      title: 'Resources',
      subNav: ["Blog", "Developers", "Support"]
    },
    {
      id: 3,
      title: 'Company',
      subNav: ["About", "Our Team", "Careers", "Contact"]
    },
  ];

  return (
    <footer className='px-6 md:px-16 lg:px-28 py-12 bg-gray950 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-12'>
      <div>
        <img src="/images/logo-footer.svg" alt="Logo" className="w-full md:w-4/5 h-full block object-cover" />
      </div>

      <div className="gap-12 md:gap-10 flex flex-col md:flex-row md:items-start justify-between w-full lg:w-3xl">
        {/* Navigation link */}
        <nav>
          <ul className="flex flex-col md:flex-row gap-7 lg:gap-24">
            {navLinks.map(link => (
              <li
                key={link.id}
                className="text-center md:text-start space-y-5"
              >
                <p className="text-white text-lg md:text-sm">{link.title}</p>

                <div className="flex flex-col gap-2">
                  {link.subNav.map((sublink, index) => (
                    <a
                      href="#"
                      key={index}
                      className="text-gray500 text-base md:text-sm hover:text-blue400"
                    >
                      {sublink}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social links */}
        <div className='flex items-center justify-center gap-4 '>
          {socialIcons.map(icon => (
            <a
              href="#"
              key={icon.id}
              className="text-2xl md:text-xl hover:text-blue400 text-white"
            >
              {icon.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer;