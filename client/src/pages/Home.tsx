import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

const translations = {
  ko: {
    'header-logo': 'CORNERVERY',
    'nav-about': '소개',
    'nav-materials': '재질 안내',
    'nav-guide': '사용 가이드',
    'nav-as': 'A/S 안내',
    'nav-inquiry': '주문 문의',
    'about-title': '코너버리 소개',
    'about-desc': '코너버리는 패키지 박스의 모서리를 전용 스테이플로 고정하는 코너버리 스테이플러와 스테이플을 만듭니다.',
    'about-subtitle1': '우리의 가치',
    'about-value1': '코너버리 스테이플러를 사용하는 패키지 박스는 최소한의 종이 전개도를 사용해 패키지 박스에 쓰이는 종이 사용량 및 제작 단가가 최소화됩니다. 테이프나 본드 같은 화학물질을 사용하지 않고 제작이 가능한 친환경 패키지 박스로 철침을 제거하면 종이와 철침을 분류하여 재활용이 가능합니다.',
    'about-subtitle2': '효율성과 지속가능성',
    'about-value2': '이렇게 만드는 박스는 전개도 형태로 보관이 가능해 공간을 차지하는 부피 또한 최소화합니다. 우리의 사업은 패키지 박스를 제작하면서 어려움을 겪는 판매자들을 위해, 더 이상 자원을 낭비하는 패키지 박스를 원하지 않는 소비자들을 위해 시작되었습니다. 우리는 모두가 만족할 수 있는 가장 효과적인 패키지 박스 제작방법과 제품을 제공합니다.',
    'materials-title': '기성박스 재질 및 사이즈',
    'materials-desc': '코너버리에서 제공하는 다양한 기성박스 종류와 사이즈를 확인하세요.',
    'materials-subtitle1': '블랙 색상',
    'materials-black1': '뉴에코블랙 합지',
    'materials-black1-desc': '친환경 소재의 검은색 합지로 고급스러운 느낌과 우수한 내구성을 제공합니다. 사이즈: 6x6x3, 9x9x5, 14x10x3, 18x6x4.5 (cm)',
    'materials-subtitle2': '그레이 색상',
    'materials-gray1': 'E보드',
    'materials-gray1-desc': '가볍고 경제적인 그레이 색상 재질로 일반적인 패키징에 널리 사용됩니다. 사이즈: 6x6x3, 9x9x5, 14x10x3, 18x6x4.5 (cm)',
    'materials-gray2': 'NS보드',
    'materials-gray2-desc': '프리미엄 그레이 재질로 뛰어난 강도와 고급스러운 질감을 자랑합니다. 사이즈: 9x9x5, 9x9x6, 15x15x6, 22x18x4 (cm)',
    'materials-subtitle3': '화이트 색상',
    'materials-white1': '쿠션지',
    'materials-white1-desc': '부드러운 화이트 색상의 쿠션지로 럭셔리한 패키징에 최적입니다. 사이즈: 9x9x5, 12x11.5x6.5, 14x10x3, 20x12x5, 22x14x8 (cm)',
    'materials-white2': '로얄아이보리 합지',
    'materials-white2-desc': '밝은 화이트 색상의 고급 합지로 세련된 패키징을 연출합니다. 사이즈: 12x11.5x6.5, 22x18x4 (cm)',
    'materials-subtitle4': '기타 색상',
    'materials-other1': '에스카 보드',
    'materials-other1-desc': '독특한 색감의 특수 보드로 차별화된 브랜드 이미지를 표현합니다.',
    'materials-other2': '얼스팩 합지',
    'materials-other2-desc': '친환경 소재의 특수 합지로 지속가능한 패키징을 추구하는 브랜드에 적합합니다.',
    'materials-black1-feature': '친환경 소재의 검은색 합지로 고급스러운 느낌과 우수한 내구성을 제공합니다.',
    'materials-gray1-feature': '가볍고 경제적인 그레이 색상 재질로 일반적인 패키징에 널리 사용됩니다.',
    'materials-gray2-feature': '프리미엄 그레이 재질로 뛰어난 강도와 고급스러운 질감을 자랑합니다.',
    'materials-white1-feature': '부드러운 화이트 색상의 쿠션지로 럭셔리한 패키징에 최적입니다.',
    'materials-white2-feature': '밝은 화이트 색상의 고급 합지로 세련된 패키징을 연출합니다.',
    'materials-other1-feature': '독특한 색감의 특수 보드로 차별화된 브랜드 이미지를 표현합니다.',
    'materials-other2-feature': '친환경 소재의 특수 합지로 지속가능한 패키징을 추구하는 브랜드에 적합합니다.',
    'guide-title': '스테이플러 사용 가이드',
    'guide-desc': '코너버리 스테이플러를 올바르게 사용하는 방법을 알아보세요.',
    'step1': '박스 준비',
    'step2': '모서리 정렬',
    'step3': '스테이플링',
    'step4': '완성',
    'guide-subtitle1': '상세 가이드',
    'guide-content1': '코너버리 스테이플러는 박스의 모서리 부분에 스테이플을 고정하여 박스를 완성시키는 도구입니다. 정확한 사용법을 따르면 안정적이고 깔끔한 박스를 만들 수 있습니다.',
    'guide-subtitle2': '주의사항',
    'guide-caution': '• 스테이플러 사용 시 손가락이 끼지 않도록 주의하세요.',
    'guide-caution2': '• 박스의 모서리가 정렬되지 않으면 스테이플이 제대로 고정되지 않을 수 있습니다.',
    'guide-caution3': '• 종이의 두께에 맞는 스테이플을 사용해주세요.',
    'as-title': 'A/S 안내',
    'as-desc': '코너버리 제품의 A/S 및 유지보수 정보를 확인하세요.',
    'as-subtitle1': '제품 수리 및 유지보수',
    'as-content1': '코너버리 스테이플러는 정기적인 관리와 유지보수로 오랫동안 사용할 수 있습니다. 제품에 문제가 발생하거나 수리가 필요한 경우, 아래 A/S 신청 양식을 통해 신청해주시면 담당자가 빠르게 대응하겠습니다.',
    'as-contact-label': '고객센터',
    'as-phone': '📞 070-8801-1917',
    'as-hours': '⏰ 주말·공휴일 제외 10:00 - 16:00 (점심시간 12:00 - 13:00)',
    'as-email': '📧 cornervery@gmail.com',
    'custom-title': '주문제작 문의',
    'custom-desc': '코너버리 기성박스를 맞춤 제작으로 주문하세요. 아래 양식을 작성하여 제출해주시면 담당자가 연락드리겠습니다.',
    'compare-size-note': '- 여러 사이즈로 비교견적을 원하실 경우 문의 메시지에 다른 사이즈도 추가 작성해주세요',
    'label-author': '작성자/업체명 *',
    'label-email': '이메일 *',
    'label-contact': '연락처 *',
    'label-product': '내용물(상품명) *',
    'label-quantity': '제작수량 *',
    'qty-placeholder': '선택하세요',
    'qty-1': '1개',
    'qty-2': '2개',
    'qty-3': '3개',
    'qty-100': '100개',
    'qty-200': '200개',
    'qty-300': '300개',
    'qty-500': '500개',
    'qty-1000': '1000개',
    'qty-other': '기타',
    'label-box-type': '제작형태 *',
    'box-type-placeholder': '선택하세요',
    'box-type-diecut': '패키지 전개도',
    'box-type-stapling': '스테이플링박스',
    'label-box-shape': '박스형태 *',
    'box-shape-placeholder': '선택하세요',
    'box-shape-topbottom': '상하박스',
    'box-shape-custom': '규격 외 형태 (별도 문의)',
    'label-top-height': '상단높이 (cm)',
    'top-height-note': '(단차를 두실 경우 입력하세요)',
    'label-box-size': '박스규격 - 하단 내측 기준 (cm) *',
    'size-note': '※ 높이가 8cm를 초과할 시 박스 사이에 벌어짐이 있을 수도 있습니다.',
    'label-paper-type': '종이선택 *',
    'paper-type-note': '(예: 뉴에코블랙 합지, E보드, NS보드, 쿠션지, 로얄아이보리 합지, 에스카보드, 얼스팩 합지 등)',
    'label-finishing': '후가공',
    'finishing-placeholder': '정확한 견적을 위해 후가공 시안 이미지 전달 부탁드립니다.',
    'label-divider': '식기리 및 칸막이',
    'divider-placeholder': '제작 원하시는 형태의 이미지 전달 부탁드립니다.',
    'label-address': '납품주소',
    'address-placeholder': '성함 / 연락처 / 주소 / 배송메모',
    'label-message': '문의 메시지',
    'message-placeholder': '추가 문의사항이 있으시면 입력해주세요.',
    'submit-btn': '제출하기',
    'box-size-placeholder': '가로 x 세로 x 높이 (예: 10 x 10 x 5)',
    'paper-type-placeholder': '사용하실 종이를 입력해주세요',
    'footer-company': '회사정보',
    'footer-name': '회사명: CORNERVERY CO.,LTD.',
    'footer-owner': '대표: KIM YOUNG JIN',
    'footer-registration': '사업등록번호: 753-88-03021',
    'footer-contact': '연락처',
    'footer-phone': '📞 070-8801-1917',
    'footer-email': '📧 cornervery@gmail.com',
    'footer-hours': '⏰ 주말·공휴일 제외 10:00 - 16:00',
    'footer-address': '주소',
    'footer-location': '196-15, Nowon-ro 1-gil, Buk-gu, Daegu, Republic of Korea',
    'footer-copyright': '© 2024 CORNERVERY. All rights reserved.'
  },
  en: {
    'header-logo': 'CORNERVERY',
    'nav-about': 'About',
    'nav-materials': 'Materials',
    'nav-guide': 'Guide',
    'nav-as': 'Support',
    'nav-inquiry': 'Inquiry',
    'about-title': 'About Cornervery',
    'about-desc': 'Cornervery makes the Cornervery stapler which fixes the corners of packaging boxes with our exclusive staples.',
    'about-subtitle1': 'Our Values',
    'about-value1': 'Packaging boxes using the Cornervery stapler use minimal packaging die cut to minimize paper usage and production costs. Since it is possible to make boxes without tape or glue, paper and staples can be sorted and recycled when staples are removed.',
    'about-subtitle2': 'Efficiency and Sustainability',
    'about-value2': 'These boxes can be stored in packaging die cut form, minimizing storage space. We launched Cornervery for sellers struggling with packaging box production and consumers who no longer want packaging that wastes resources. We provide the most effective packaging box production methods and products that satisfy everyone.',
    'materials-title': 'Ready-made Box Materials & Sizes',
    'materials-desc': 'Check out the various types and sizes of ready-made boxes provided by Cornervery.',
    'materials-subtitle1': 'Black Color',
    'materials-black1': 'New Eco Black Composite',
    'materials-black1-desc': 'Eco-friendly black composite with excellent durability. Sizes: 6x6x3, 9x9x5, 14x10x3, 18x6x4.5 (cm)',
    'materials-black1-feature': 'Eco-friendly black composite offering a luxurious feel and excellent durability',
    'materials-subtitle2': 'Gray Color',
    'materials-gray1': 'E-board',
    'materials-gray1-desc': 'Lightweight and economical gray material available in various sizes. Sizes: 6x6x3, 9x9x5, 14x10x3, 18x6x4.5 (cm)',
    'materials-gray1-feature': 'Lightweight and economical gray material widely used for general packaging',
    'materials-gray2': 'NS Board',
    'materials-gray2-desc': 'Premium gray material with sturdy and luxurious feel. Sizes: 9x9x5, 9x9x6, 15x15x6, 22x18x4 (cm)',
    'materials-gray2-feature': 'Premium gray material boasting excellent strength and luxurious texture',
    'materials-subtitle3': 'White Color',
    'materials-white1': 'Cushion Paper',
    'materials-white1-desc': 'Soft white color suitable for luxury packaging. Sizes: 9x9x5, 12x11.5x6.5, 14x10x3, 20x12x5, 22x14x8 (cm)',
    'materials-white1-feature': 'Soft white cushion paper ideal for luxury packaging',
    'materials-white2': 'Royal Ivory Composite',
    'materials-white2-desc': 'Warm-toned white color optimal for premium packaging. Sizes: 12x11.5x6.5, 22x18x4 (cm)',
    'materials-white2-feature': 'Bright white premium composite creating refined packaging',
    'materials-subtitle4': 'Other Colors',
    'materials-other1': 'Esca Board',
    'materials-other1-desc': 'Unique colored special material for distinctive packaging.',
    'materials-other1-feature': 'Special board with unique color expressing distinctive brand image',
    'materials-other2': 'Earthpack Composite',
    'materials-other2-desc': 'Eco-friendly special material suitable for environmentally conscious brands.',
    'materials-other2-feature': 'Eco-friendly special composite suitable for brands pursuing sustainable packaging',
    'guide-title': 'Stapler Usage Guide',
    'guide-desc': 'Learn how to use the Cornervery stapler correctly.',
    'step1': 'Box Preparation',
    'step2': 'Corner Alignment',
    'step3': 'Stapling',
    'step4': 'Completion',
    'guide-subtitle1': 'Detailed Guide',
    'guide-content1': 'The Cornervery stapler is a tool that fixes staples to the corners of a box to complete it. By following the correct usage method, you can create stable and neat boxes.',
    'guide-subtitle2': 'Precautions',
    'guide-caution': '• Be careful not to get your fingers caught when using the stapler.',
    'guide-caution2': '• If the box corners are not aligned, the staples may not be fixed properly.',
    'guide-caution3': '• Use staples that match the thickness of the paper.',
    'as-title': 'Support & A/S',
    'as-desc': 'Check out A/S and maintenance information for Cornervery products.',
    'as-subtitle1': 'Product Repair & Maintenance',
    'as-content1': 'The Cornervery stapler can be used for a long time with regular care and maintenance. If there is a problem with the product or repair is needed, please apply through the form below and our staff will respond quickly.',
    'as-contact-label': 'Customer Center',
    'as-phone': '📞 070-8801-1917',
    'as-hours': '⏰ 10:00 - 16:00 (Excluding weekends and holidays, Lunch 12:00 - 13:00)',
    'as-email': '📧 cornervery@gmail.com',
    'custom-title': 'Custom Order Inquiry',
    'compare-size-note': '- If you want to compare multiple sizes, please add other sizes in the inquiry message.',
    'custom-desc': 'Order custom-made Cornervery ready-made boxes. Please fill out the form below and submit it, and our staff will contact you.',
    'label-author': 'Author/Company Name *',
    'label-email': 'Email *',
    'label-contact': 'Contact *',
    'label-product': 'Product Name *',
    'label-quantity': 'Production Quantity *',
    'qty-placeholder': 'Select',
    'qty-1': '1 unit',
    'qty-2': '2 units',
    'qty-3': '3 units',
    'qty-100': '100 units',
    'qty-200': '200 units',
    'qty-300': '300 units',
    'qty-500': '500 units',
    'qty-1000': '1000 units',
    'qty-other': 'Other',
    'label-box-type': 'Box Type *',
    'box-type-placeholder': 'Select',
    'box-type-diecut': 'Package Die Cut',
    'box-type-stapling': 'Stapling Box',
    'label-box-shape': 'Box Shape *',
    'box-shape-placeholder': 'Select',
    'box-shape-topbottom': 'Two-piece Box',
    'box-shape-custom': 'Custom Shape (Contact)',
    'label-top-height': 'Top Height (cm)',
    'top-height-note': '(Enter if you want to create a step difference)',
    'label-box-size': 'Box Dimensions - Bottom Interior (cm) *',
    'size-note': '※ If height exceeds 8cm, there may be gaps between boxes.',
    'label-paper-type': 'Paper Type *',
    'paper-type-note': '(e.g., New Eco Black Composite, E-board, NS Board, Cushion Paper, Royal Ivory Composite, Esca Board, Earthpack Composite, etc.)',
    'label-finishing': 'Finishing',
    'finishing-placeholder': 'Please provide finishing mockup image for accurate quote.',
    'label-divider': 'Dividers & Partitions',
    'divider-placeholder': 'Please provide image of desired divider shape.',
    'label-address': 'Delivery Address',
    'address-placeholder': 'Name / Contact / Address / Shipping Notes',
    'label-message': 'Inquiry Message',
    'message-placeholder': 'Please enter any additional inquiries.',
    'submit-btn': 'Submit',
    'box-size-placeholder': 'Width x Length x Height (e.g., 10 x 10 x 5)',
    'paper-type-placeholder': 'Enter the paper type you will use',
    'footer-company': 'Company Info',
    'footer-name': 'Company: CORNERVERY CO.,LTD.',
    'footer-owner': 'CEO: KIM YOUNG JIN',
    'footer-registration': 'Business Registration: 753-88-03021',
    'footer-contact': 'Contact',
    'footer-phone': '📞 070-8801-1917',
    'footer-email': '📧 cornervery@gmail.com',
    'footer-hours': '⏰ 10:00 - 16:00 (Excluding weekends and holidays)',
    'footer-address': 'Address',
    'footer-location': '196-15, Nowon-ro 1-gil, Buk-gu, Daegu, Republic of Korea',
    'footer-copyright': '© 2024 CORNERVERY. All rights reserved.'
  }
};

export default function Home() {
  const [language, setLanguage] = useState<'ko' | 'en'>('ko');
  const [isHeaderFixed, setIsHeaderFixed] = useState(false);
  const [formData, setFormData] = useState({
    author: '',
    email: '',
    contact: '',
    product: '',
    quantity: '',
    boxType: '',
    boxShape: '',
    topHeight: '',
    boxSize: '',
    paperType: '',
    finishing: '',
    finishingFileUrl: '',
    divider: '',
    address: '',
    message: '',
  });
  const [fileUploadProgress, setFileUploadProgress] = useState<number>(0);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  const t = (key: string) => translations[language][key as keyof typeof translations['ko']] || key;
  const submitInquiry = trpc.inquiry.submit.useMutation();
  const uploadFile = trpc.inquiry.uploadFile.useMutation();

  const handleScroll = () => {
    setIsHeaderFixed(window.scrollY > 0);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await submitInquiry.mutateAsync({
        ...formData,
        language,
      });
      
      toast.success(result.message);
      setFormData({
        author: '',
        email: '',
        contact: '',
        product: '',
        quantity: '',
        boxType: '',
        boxShape: '',
        topHeight: '',
        boxSize: '',
        paperType: '',
        finishing: '',
        finishingFileUrl: '',
        divider: '',
        address: '',
        message: '',
      });
      setUploadedFileName('');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '오류가 발생했습니다.');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setFileUploadProgress(0);
      const reader = new FileReader();
      
      reader.onload = async (event) => {
        try {
          const base64Data = (event.target?.result as string)?.split(',')[1];
          if (!base64Data) throw new Error('파일 읽기 실패');
          
          setFileUploadProgress(50);
          
          const result = await uploadFile.mutateAsync({
            fileName: file.name,
            fileData: base64Data,
            contentType: file.type || 'application/octet-stream',
          });
          
          setFileUploadProgress(100);
          setFormData({ ...formData, finishingFileUrl: result.url });
          setUploadedFileName(file.name);
          toast.success(language === 'ko' ? '파일이 성공적으로 업로드되었습니다.' : 'File uploaded successfully.');
          
          setTimeout(() => setFileUploadProgress(0), 1000);
        } catch (error) {
          toast.error(error instanceof Error ? error.message : (language === 'ko' ? '파일 업로드 실패' : 'File upload failed'));
          setFileUploadProgress(0);
        }
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error(language === 'ko' ? '파일 처리 중 오류 발생' : 'Error processing file');
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className={`${isHeaderFixed ? 'fixed top-0 left-0 right-0 shadow-md' : ''} bg-background border-b border-border z-50 transition-all duration-300`}>
        <div className="container flex items-center justify-between h-16">
          <div className="text-2xl font-bold tracking-tight">{t('header-logo')}</div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-sm hover:text-accent transition-colors">{t('nav-about')}</button>
            <button onClick={() => scrollToSection('materials')} className="text-sm hover:text-accent transition-colors">{t('nav-materials')}</button>
            <button onClick={() => scrollToSection('inquiry')} className="text-sm hover:text-accent transition-colors">{t('nav-inquiry')}</button>
            <button onClick={() => scrollToSection('guide')} className="text-sm hover:text-accent transition-colors">{t('nav-guide')}</button>
            <button onClick={() => scrollToSection('as')} className="text-sm hover:text-accent transition-colors">{t('nav-as')}</button>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'ko' ? 'en' : 'ko')}
              className="px-3 py-1 text-sm border border-border rounded hover:bg-muted transition-colors"
            >
              {language === 'ko' ? 'EN' : 'KO'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {/* About Section */}
        <section id="about" className="section-padding bg-background">
          <div className="container">
            <div className="section-title">
              <div className="section-divider"></div>
              <h2 className="section-title-text">{t('about-title')}</h2>
            </div>
            <p className="text-lg mb-12 text-muted-foreground max-w-2xl">{t('about-desc')}</p>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="card-base p-8">
                <h3 className="text-xl font-bold mb-4">{t('about-subtitle1')}</h3>
                <p className="text-muted-foreground leading-relaxed">{t('about-value1')}</p>
              </div>
              <div className="card-base p-8">
                <h3 className="text-xl font-bold mb-4">{t('about-subtitle2')}</h3>
                <p className="text-muted-foreground leading-relaxed">{t('about-value2')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Materials Section */}
        <section id="materials" className="section-padding bg-muted/30">
          <div className="container">
            <div className="section-title">
              <div className="section-divider"></div>
              <h2 className="section-title-text">{t('materials-title')}</h2>
            </div>
            <p className="text-lg mb-12 text-muted-foreground max-w-2xl">{t('materials-desc')}</p>
            
            <div className="card-base p-8 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left py-3 px-4 font-bold">{language === 'ko' ? '재질명' : 'Material'}</th>
                    <th className="text-left py-3 px-4 font-bold">{language === 'ko' ? '특징' : 'Features'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{language === 'ko' ? '뉴에코블랙' : 'New Eco Black'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t('materials-black1-feature')}</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{language === 'ko' ? 'E보드' : 'E-board'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t('materials-gray1-feature')}</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{language === 'ko' ? 'NS보드' : 'NS Board'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t('materials-gray2-feature')}</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{language === 'ko' ? '쿠션지' : 'Cushion Paper'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t('materials-white1-feature')}</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{language === 'ko' ? '로얄아이보리' : 'Royal Ivory'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t('materials-white2-feature')}</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{language === 'ko' ? '얼스팩' : 'Earthpack'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t('materials-other2-feature')}</td>
                  </tr>
                  <tr className="hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{language === 'ko' ? '에스카보드' : 'Esca Board'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t('materials-other1-feature')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Inquiry Form Section */}
        <section id="inquiry" className="section-padding bg-background">
          <div className="container max-w-2xl">
            <div className="section-title">
              <div className="section-divider"></div>
              <h2 className="section-title-text">{t('custom-title')}</h2>
            </div>
            <p className="text-lg mb-8 text-muted-foreground">{t('custom-desc')}</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">{t('label-author')}</label>
                  <Input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    required
                    className="input-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">{t('label-email')}</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="input-base"
                    placeholder={t('email-placeholder')}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">{t('label-contact')}</label>
                  <Input
                    type="text"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    required
                    className="input-base"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">{t('label-product')}</label>
                  <Input
                    type="text"
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    required
                    className="input-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">{t('label-quantity')} {language === 'ko' ? '(3개까지 비교견적 입력 가능)' : '(Up to 3 comparative quotes)'}</label>
                  <Input
                    type="text"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder={language === 'ko' ? '예: 100, 200, 300' : 'e.g., 100, 200, 300'}
                    required
                    className="input-base"
                  />
                  <p className="text-xs text-amber-600 mt-2 font-medium">
                    {language === 'ko' ? '💡 100개, 200개는 단가가 높습니다. 더 저렴한 견적을 원하시면 300개 이상을 추천드립니다.' : '💡 100 and 200 units have higher unit prices. For better pricing, we recommend 300 units or more.'}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">{t('label-box-type')}</label>
                  <Select value={formData.boxType} onValueChange={(value) => setFormData({ ...formData, boxType: value })}>
                    <SelectTrigger className="input-base">
                      <SelectValue placeholder={t('box-type-placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diecut">{t('box-type-diecut')}</SelectItem>
                      <SelectItem value="stapling">{t('box-type-stapling')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">{t('label-box-shape')}</label>
                  <Select value={formData.boxShape} onValueChange={(value) => setFormData({ ...formData, boxShape: value })}>
                    <SelectTrigger className="input-base">
                      <SelectValue placeholder={t('box-shape-placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="topbottom">{t('box-shape-topbottom')}</SelectItem>
                      <SelectItem value="custom">{t('box-shape-custom')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{t('label-box-size')}</label>
                <Input
                  type="text"
                  placeholder={t('box-size-placeholder')}
                  value={formData.boxSize}
                  onChange={(e) => setFormData({ ...formData, boxSize: e.target.value })}
                  required
                  className="input-base"
                />
                <p className="text-xs text-muted-foreground mt-1">{t('size-note')}</p>
                <p className="text-xs text-amber-700 mt-2 font-medium">{t('compare-size-note')}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{t('label-top-height')}</label>
                <Input
                  type="text"
                  placeholder="cm"
                  value={formData.topHeight}
                  onChange={(e) => setFormData({ ...formData, topHeight: e.target.value })}
                  className="input-base"
                />
                <p className="text-xs text-amber-700 mt-1 font-medium">{t('top-height-note')}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{t('label-paper-type')}</label>
                <Input
                  type="text"
                  placeholder={t('paper-type-placeholder')}
                  value={formData.paperType}
                  onChange={(e) => setFormData({ ...formData, paperType: e.target.value })}
                  required
                  className="input-base"
                />
                <p className="text-xs text-muted-foreground mt-1">{t('paper-type-note')}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{t('label-finishing')}</label>
                <Textarea
                  placeholder={t('finishing-placeholder')}
                  value={formData.finishing}
                  onChange={(e) => setFormData({ ...formData, finishing: e.target.value })}
                  className="input-base min-h-24"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{language === 'ko' ? '후가공 파일 업로드' : 'Finishing File Upload'}</label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted/50 transition-colors">
                  <input
                    type="file"
                    id="finishing-file"
                    onChange={handleFileUpload}
                    disabled={uploadFile.isPending}
                    className="hidden"
                    accept=".ai,.pdf,.png,.jpg,.jpeg,.gif,.svg,.eps,.cdr"
                  />
                  <label htmlFor="finishing-file" className="cursor-pointer block">
                    <div className="text-2xl mb-2">📁</div>
                    <p className="font-semibold text-sm mb-1">
                      {uploadedFileName || (language === 'ko' ? '파일을 클릭하거나 드래그하여 업로드' : 'Click or drag file to upload')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {language === 'ko' ? '칼선 파일, 일러스트, 이미지 등 (AI, PDF, PNG, JPG, GIF, SVG, EPS, CDR)' : 'Cut line files, illustrations, images, etc. (AI, PDF, PNG, JPG, GIF, SVG, EPS, CDR)'}
                    </p>
                  </label>
                </div>
                {fileUploadProgress > 0 && fileUploadProgress < 100 && (
                  <div className="mt-3 w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-accent h-full transition-all duration-300"
                      style={{ width: `${fileUploadProgress}%` }}
                    />
                  </div>
                )}
                {uploadedFileName && (
                  <p className="text-xs text-green-600 mt-2 font-medium">✓ {uploadedFileName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{t('label-divider')}</label>
                <Textarea
                  placeholder={t('divider-placeholder')}
                  value={formData.divider}
                  onChange={(e) => setFormData({ ...formData, divider: e.target.value })}
                  className="input-base min-h-24"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{t('label-address')}</label>
                <Textarea
                  placeholder={t('address-placeholder')}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="input-base min-h-20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{t('label-message')}</label>
                <Textarea
                  placeholder={t('message-placeholder')}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-base min-h-24"
                />
              </div>

              <Button
                type="submit"
                disabled={submitInquiry.isPending}
                className="btn-primary w-full"
              >
                {submitInquiry.isPending ? '제출 중...' : t('submit-btn')}
              </Button>
            </form>
          </div>
        </section>

        {/* Guide Section */}
        <section id="guide" className="section-padding bg-background">
          <div className="container">
            <div className="section-title">
              <div className="section-divider"></div>
              <h2 className="section-title-text">{t('guide-title')}</h2>
            </div>
            <p className="text-lg mb-12 text-muted-foreground max-w-2xl">{t('guide-desc')}</p>
            
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="card-base p-8 text-center">
                  <div className="text-4xl font-bold text-accent mb-4">{step}</div>
                  <h4 className="font-bold">{t(`step${step}`)}</h4>
                </div>
              ))}
            </div>

            <div className="card-base p-8 mb-8">
              <h3 className="text-xl font-bold mb-4">{t('guide-subtitle1')}</h3>
              <p className="text-muted-foreground">{t('guide-content1')}</p>
            </div>

            <div className="card-base p-8 mb-8">
              <h3 className="text-xl font-bold mb-4">스테이플러 사용법 동영상</h3>
              <a href="https://youtu.be/2Xa0SjYElgs?si=cGDCgcEpylkA_RpI" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline font-semibold">
                <span>🎥 YouTube에서 보기</span>
              </a>
            </div>

            <div className="card-base p-8">
              <h3 className="text-xl font-bold mb-4">{t('guide-subtitle2')}</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>{t('guide-caution')}</p>
                <p>{t('guide-caution2')}</p>
                <p>{t('guide-caution3')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* A/S Section */}
        <section id="as" className="section-padding bg-muted/30">
          <div className="container">
            <div className="section-title">
              <div className="section-divider"></div>
              <h2 className="section-title-text">{t('as-title')}</h2>
            </div>
            <p className="text-lg mb-12 text-muted-foreground max-w-2xl">{t('as-desc')}</p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="card-base p-8">
                <h3 className="text-xl font-bold mb-4">{t('as-subtitle1')}</h3>
                <p className="text-muted-foreground">{t('as-content1')}</p>
              </div>
              
              <div className="card-base p-8">
                <h3 className="text-xl font-bold mb-6">{t('as-contact-label')}</h3>
                <div className="space-y-3 text-sm">
                  <p>{t('as-phone')}</p>
                  <p>{t('as-email')}</p>
                  <p className="text-xs text-muted-foreground">{t('as-hours')}</p>
                </div>
              </div>
            </div>

            <div className="card-base p-8">
              <h3 className="text-xl font-bold mb-6">부품 교체 동영상</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <a href="https://youtu.be/n6xiGrmB5uc?si=ShWIiVO6L8vse4Mj" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline font-semibold">
                    <span>🎥 베어링 교체</span>
                  </a>
                </div>
                <div>
                  <a href="https://youtu.be/n6xiGrmB5uc?si=ShWIiVO6L8vse4Mj" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline font-semibold">
                    <span>🎥 레일 받침 스프링 교체</span>
                  </a>
                </div>
                <div>
                  <a href="https://youtu.be/JcUgAz7YTwI?si=tdu8gGxIzFeO-2Ot" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline font-semibold">
                    <span>🎥 레일 스프링 교체</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">{t('footer-company')}</h4>
              <div className="space-y-2 text-sm opacity-90">
                <p>{t('footer-name')}</p>
                <p>{t('footer-owner')}</p>
                <p>{t('footer-registration')}</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t('footer-contact')}</h4>
              <div className="space-y-2 text-sm opacity-90">
                <p>{t('footer-phone')}</p>
                <p>{t('footer-email')}</p>
                <p className="text-xs">{t('footer-hours')}</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t('footer-address')}</h4>
              <p className="text-sm opacity-90">{t('footer-location')}</p>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-75">
            <p>{t('footer-copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
