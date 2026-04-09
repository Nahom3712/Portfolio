import { FaInstagram, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="Footer">
      <h4>Contact me</h4>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos atque sed
        fugit quod sequi, eligendi laudantium temporibus accusamus aliquid. <br />
        Deleniti nisi suscipit error delectus, veniam commodi. Maiores quidem
        itaque consectetur!
      </p>
      <div className="FooterIcons">
        <FaInstagram></FaInstagram>
        <FaFacebook></FaFacebook>
        <FaTwitter></FaTwitter>
        <FaLinkedin></FaLinkedin>
      </div>
    </div>
  );
};

export default Footer;
