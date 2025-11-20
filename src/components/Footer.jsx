
import React from 'react';
import { Phone, Mail, Printer, MessageCircle, Facebook, Twitter, Instagram, Youtube, MapPin, Globe, Clock } from 'lucide-react';
import logoImage from '@/assets/log108.png';

const Footer = () => {
    return (
        <footer className="relative bg-white text-gray-800 overflow-hidden border-t border-gray-200">
            <div className="relative z-10">
                <div className="container mx-auto px-6 py-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                        {/* Company Info Section */}
                        <div>
                            <img 
                                src={logoImage} 
                                alt="108 Alu-Net Logo" 
                                className="h-12 w-auto object-contain mb-4"
                            />
                            <div className="w-12 h-0.5 bg-[#1B5E20] mb-4"></div>
                            <a 
                                href="http://www.108alunet.com" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#1B5E20] transition-colors"
                            >
                                <Globe className="w-4 h-4" />
                                www.108alunet.com
                            </a>
                        </div>

                        {/* Contact Information Section */}
                        <div>
                            <h3 className="text-base font-semibold mb-3 flex items-center gap-2 text-gray-900">
                                <MapPin className="w-4 h-4 text-[#1B5E20]" />
                                ที่อยู่
                            </h3>
                            <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                49/290 หทัยราษฎร์ 37<br />
                                ถ.หทัยราษฎร์ หมู่บ้านเมืองประชา<br />
                                แขวงสามวาตะวันตก<br />
                                เขตคลองสามวา กทม. 10510
                            </p>
                        </div>

                        {/* Contact Details */}
                        <div>
                            <h3 className="text-base font-semibold mb-3 text-gray-900">ติดต่อเรา</h3>
                            <div className="space-y-2.5 text-sm">
                                <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-[#1B5E20]" />
                                    <span className="text-gray-600">Tel:</span>
                                    <span className="font-medium text-gray-900">02-9067100</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Printer className="w-4 h-4 text-[#1B5E20]" />
                                    <span className="text-gray-600">Fax:</span>
                                    <span className="font-medium text-gray-900">02-548-0908</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-[#1B5E20]" />
                                    <span className="font-medium text-gray-900">108alunett@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MessageCircle className="w-4 h-4 text-[#1B5E20]" />
                                    <span className="text-gray-600">LINE:</span>
                                    <span className="font-medium text-gray-900">108Alunet</span>
                                </div>
                            </div>
                        </div>

                        {/* Working Hours & Social */}
                        <div>
                            <h3 className="text-base font-semibold mb-3 flex items-center gap-2 text-gray-900">
                                <Clock className="w-4 h-4 text-[#1B5E20]" />
                                เวลาทำการ
                            </h3>
                            <div className="space-y-1.5 text-sm mb-5">
                                <div className="flex justify-between text-gray-600">
                                    <span>จันทร์ - ศุกร์</span>
                                    <span className="font-medium text-gray-900">08:00-17:00</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>เสาร์</span>
                                    <span className="font-medium text-gray-900">08:00-12:00</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>อาทิตย์</span>
                                    <span className="font-medium text-gray-900">ปิดทำการ</span>
                                </div>
                            </div>
                            
                            <h4 className="text-sm font-semibold mb-2 text-gray-900">ติดตามเรา</h4>
                            <div className="flex gap-2">
                                <a 
                                    href="https://www.facebook.com" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 bg-gray-100 hover:bg-[#1B5E20] rounded-lg flex items-center justify-center transition-all duration-300 border border-gray-200 hover:border-[#1B5E20] group"
                                    aria-label="Facebook"
                                >
                                    <Facebook className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                                <a 
                                    href="https://www.twitter.com" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 bg-gray-100 hover:bg-[#1B5E20] rounded-lg flex items-center justify-center transition-all duration-300 border border-gray-200 hover:border-[#1B5E20] group"
                                    aria-label="Twitter"
                                >
                                    <Twitter className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                                <a 
                                    href="https://www.instagram.com" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 bg-gray-100 hover:bg-[#1B5E20] rounded-lg flex items-center justify-center transition-all duration-300 border border-gray-200 hover:border-[#1B5E20] group"
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                                <a 
                                    href="https://www.youtube.com" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 bg-gray-100 hover:bg-[#1B5E20] rounded-lg flex items-center justify-center transition-all duration-300 border border-gray-200 hover:border-[#1B5E20] group"
                                    aria-label="YouTube"
                                >
                                    <Youtube className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                            </div>
                        </div>
                    </div>
                    
                    {/* Bottom Copyright Section */}
                    <div className="pt-6 border-t border-gray-200">
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-600">
                            <p>
                                &copy; {new Date().getFullYear()} <span className="font-medium text-gray-900">108 Alu-Net</span>. All Rights Reserved.
                            </p>
                            <div className="flex items-center gap-4">
                                <a href="#" className="hover:text-[#1B5E20] transition-colors">นโยบายความเป็นส่วนตัว</a>
                                <span className="text-gray-300">•</span>
                                <a href="#" className="hover:text-[#1B5E20] transition-colors">เงื่อนไขการใช้งาน</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
