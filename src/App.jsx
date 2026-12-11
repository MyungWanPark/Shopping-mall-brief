import { useEffect, useState } from 'react'
import look1 from './assets/images/look1/look1.png'
import look1Outer from './assets/images/look1/top outer.png'
import look1Inner from './assets/images/look1/top inner.png'
import look1Pants from './assets/images/look1/pants.png'
import look1Shoes from './assets/images/look1/shoes.png'
import look2 from './assets/images/look2/look2.png'
import look2Outer from './assets/images/look2/top outer.png'
import look2Inner from './assets/images/look2/top inner.png'
import look2Pants from './assets/images/look2/pants.png'
import look2Shoes from './assets/images/look2/shoe.png'
import look2Bag from './assets/images/look2/bag.png'
import look3 from './assets/images/look3/look3.png'
import look3Outer from './assets/images/look3/top outer.png'
import look3Inner from './assets/images/look3/top inner.png'
import look3Pants from './assets/images/look3/pants.png'
import look3Shoes from './assets/images/look3/shoes.png'
import look4 from './assets/images/look4/look4.png'
import look4Outer from './assets/images/look4/top outer.png'
import look4Inner from './assets/images/look4/top inner.png'
import look4Pants from './assets/images/look4/pants.png'
import look4Shoes from './assets/images/look4/shoes.png'
import look5 from './assets/images/look5/look5.png'
import look5Outer from './assets/images/look5/top outer.png'
import look5Inner from './assets/images/look5/top inner.png'
import look5Pants from './assets/images/look5/pants.png'
import look5Shoes from './assets/images/look5/shoes.png'

const products = [
  {
    name: 'LOOK 1',
    slug: 'look-1',
    eventName: 'select_look_1',
    detail: '무드 있는 가을 톤온톤 룩',
    category: '아우터',
    link: 'https://www.29cm.co.kr/',
    image: look1,
    alt: '브라운 가죽 재킷과 니트, 팬츠를 매치한 남성 코디',
    pieces: [
      { eventName: 'look1_top_outer', category: '아우터', name: '브라운 레더 블루종', detail: '툭 걸치기만 해도 완성되는 빈티지 무드', image: look1Outer },
      { eventName: 'look1_top_knit', category: '이너 (니트)', name: '오트밀 골지 라운드넥 니트', detail: '포근한 짜임으로 살려주는 고급스러운 실루엣', image: look1Inner },
      { eventName: 'look1_pants', category: '바지', name: '아이보리 투턱 와이드 치노 팬츠', detail: '체형 보정은 기본, 여유롭게 떨어지는 핏', image: look1Pants },
      { eventName: 'look1_shoes', category: '신발', name: '카멜 스웨이드 청키 더비슈즈', detail: '은은한 키높이와 묵직한 존재감을 동시에', image: look1Shoes },
      { category: '액세서리', name: '다크 브라운 가죽 스트랩 손목시계', detail: '클래식한 룩에 방점을 찍는 미니멀 포인트' },
    ],
  },
  {
    name: 'LOOK 2',
    slug: 'look-2',
    eventName: 'select_look_2',
    detail: '차분한 핏의 가을 데일리 룩',
    category: '상의',
    link: 'https://www.29cm.co.kr/',
    image: look2,
    alt: '다크 브라운 크롭 재킷과 화이트 니트, 차콜 슬랙스를 매치한 남성 코디',
    pieces: [
      { eventName: 'look2_top_outer', category: '아우터', name: '다크 브라운 울 크롭 자켓', detail: '클래식한 카라와 깔끔한 크롭 기장의 정석', image: look2Outer },
      { eventName: 'look2_top_inner', category: '이너', name: '화이트 골지 라운드넥 니트', detail: '어떤 아우터에도 찰떡인 화사한 베이직 니트', image: look2Inner },
      { eventName: 'look2_pants', category: '바지', name: '차콜 투턱 와이드 울 슬랙스', detail: '핀턱 라인이 잡아주는 탄탄하고 세련된 핏', image: look2Pants },
      { eventName: 'look2_shoes', category: '신발', name: '올블랙 레더 독일군 스니커즈', detail: '캐주얼과 포멀을 넘나드는 만능 데일리 슈즈', image: look2Shoes },
      { eventName: 'look2_bag', category: '가방', name: '다크 브라운 미니 레더 크로스백', detail: '룩의 완성도를 높여주는 담백한 수납 포인트', image: look2Bag },
    ],
  },
  {
    name: 'LOOK 3',
    slug: 'look-3',
    eventName: 'select_look_3',
    detail: '산뜻한 포인트 니트 레이어드 룩',
    category: '상의',
    link: 'https://www.29cm.co.kr/',
    image: look3,
    alt: '틸 블루 케이블 니트와 화이트 셔츠, 베이지 치노를 매치한 남성 코디',
    pieces: [
      { eventName: 'look3_top_knit', category: '상의 (니트)', name: '틸 블루 케이블 라운드넥 니트', detail: '묵직한 꽈배기 짜임과 오묘한 컬러의 포인트', image: look3Outer },
      { eventName: 'look3_top_shirt', category: '이너 (셔츠)', name: '화이트 옥스포드 버튼다운 셔츠', detail: '니트 속 단정한 핏을 살려주는 레이어드 필수템', image: look3Inner },
      { eventName: 'look3_pants', category: '바지', name: '베이지 스트레이트 치노 팬츠', detail: '군더더기 없이 깔끔하게 떨어지는 데일리 면바지', image: look3Pants },
      { eventName: 'look3_shoes', category: '신발', name: '화이트 미니멀 레더 스니커즈', detail: '어떤 코디에도 맑고 산뜻하게 어우러지는 기본템', image: look3Shoes },
      { category: '액세서리', name: '다크 브라운 가죽 스트랩 손목시계', detail: '화이트 다이얼로 지적인 무드를 더하는 포인트' },
    ],
  },
  {
    name: 'LOOK 4',
    slug: 'look-4',
    eventName: 'select_look_4',
    detail: '포근한 빈티지 무드의 가을 아우터 룩',
    category: '아우터',
    link: 'https://www.29cm.co.kr/',
    image: look4,
    alt: '카키 코듀로이 재킷과 페어아일 니트, 카멜 팬츠를 매치한 남성 코디',
    pieces: [
      { eventName: 'look4_top_outer', category: '아우터', name: '다크 카키 코듀로이 카라 왁스 자켓', detail: '클래식한 무드가 물씬 풍기는 빈티지 워크웨어', image: look4Outer },
      { eventName: 'look4_top_inner', category: '이너', name: '멀티 컬러 페어아일 패턴 니트', detail: '포근한 짜임으로 룩에 생기를 불어넣는 포인트', image: look4Inner },
      { eventName: 'look4_pants', category: '바지', name: '카멜 브라운 투턱 와이드 코듀로이 팬츠', detail: '따뜻한 계절감과 여유로운 실루엣을 동시에', image: look4Pants },
      { eventName: 'look4_shoes', category: '신발', name: '올블랙 레더 독일군 스니커즈', detail: '어디든 매끄럽게 녹아드는 시크한 데일리 슈즈', image: look4Shoes },
      { category: '액세서리', name: '블랙 가죽 스트랩 손목시계', detail: '군더더기 없는 디자인의 모던한 손목 포인트' },
    ],
  },
  {
    name: 'LOOK 5',
    slug: 'look-5',
    eventName: 'select_look_5',
    detail: '편하게 걸치기 좋은 체크 셔츠 데일리 룩',
    category: '아우터',
    link: 'https://www.29cm.co.kr/',
    image: look5,
    alt: '브라운 체크 셔츠와 화이트 티셔츠, 데님을 매치한 남성 코디',
    pieces: [
      { eventName: 'look5_top_outer', category: '아우터 (셔츠)', name: '브라운 체크 플란넬 셔츠', detail: '툭 걸치기만 해도 무드가 살아나는 포근한 체크', image: look5Outer },
      { eventName: 'look5_top_inner', category: '이너', name: '화이트 크루넥 기본 반팔 티셔츠', detail: '깔끔한 목선으로 어떤 레이어드도 완벽 소화', image: look5Inner },
      { eventName: 'look5_pants', category: '바지', name: '중청 와이드 스트레이트 데님 팬츠', detail: '자연스러운 워싱과 여유로운 핏의 데일리 진', image: look5Pants },
      { eventName: 'look5_shoes', category: '신발', name: '화이트 그레이 스웨이드 독일군 스니커즈', detail: '배색 디테일로 산뜻함을 더하는 클래식 슈즈', image: look5Shoes },
      { category: '액세서리', name: '브라운 가죽 스트랩 손목시계', detail: '아이보리 다이얼로 부드러운 감성을 더한 포인트' },
    ],
  },
]

const slides = [
    {
    eyebrow: 'YOUR EVERYDAY LOOK',
    title: '오늘의 온도에\n어울리는 옷',
    description: '좋은 소재와 편안한 핏,\n오래 입을수록 마음에 드는 옷',
    image: look2,
  },
  {
    eyebrow: 'A QUIET WINTER',
    title: '깔끔하게\n입고 싶은 날',
    description: '출근부터 주말 약속까지,\n그대로 따라 입는 코디',
    image: look4,
  },

  {
    eyebrow: 'NEW SEASON, NEW MOOD',
    title: '가을을 완성하는\n작은 차이',
    description: '매일 손이 가는 기본 아이템,\n지금 가장 좋은 가격으로',
    image: look1,
  },
]

const navigation = ['아우터', '상의', '하의', '신발/악세사리', '오늘출발', '코디 모음', '베스트셀러', '숨은 키 +5cm', '커뮤니티']

function SearchIcon() {
  return (
    <svg
      className="h-[19px] w-[19px] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg
      className="h-[19px] w-[19px] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3.3" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg
      className="h-[19px] w-[19px] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

function HeartIcon({ filled = false }) {
  return (
    <svg
      className={`h-4 w-4 fill-none stroke-[#393632] [stroke-width:1.4] ${filled ? 'fill-[#8c4e43] stroke-[#8c4e43]' : ''}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10S3.2 13 3.2 8.8A4.6 4.6 0 0 1 12 6.2a4.6 4.6 0 0 1 8.8 2.6Z" />
    </svg>
  )
}

function App() {
  const [selectedProduct, setSelectedProduct] = useState(() => {
    const slug = window.location.hash.match(/^#product\/(.+)$/)?.[1]
    return products.find((product) => product.slug === slug) ?? null
  })
  const [isCartOpen, setIsCartOpen] = useState(() => window.location.hash === '#cart')
  const [activeSlide, setActiveSlide] = useState(0)
  const [activeCategory, setActiveCategory] = useState('코디 모음')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState([])
  const [cartItems, setCartItems] = useState([])
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0)
  const [notice, setNotice] = useState('')
  const slide = slides[activeSlide]

  useEffect(() => {
    const syncProductFromLocation = () => {
      const slug = window.location.hash.match(/^#product\/(.+)$/)?.[1]
      setSelectedProduct(products.find((product) => product.slug === slug) ?? null)
      setIsCartOpen(window.location.hash === '#cart')
    }
    window.addEventListener('popstate', syncProductFromLocation)
    return () => window.removeEventListener('popstate', syncProductFromLocation)
  }, [])

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === '코디 모음' ||
      activeCategory === '오늘출발' ||
      activeCategory === '베스트셀러' ||
      activeCategory === '커뮤니티' ||
      product.category === activeCategory
    const matchesSearch = `${product.name} ${product.detail}`.includes(search.trim())
    return matchesCategory && matchesSearch
  })

  const showNotice = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2200)
  }

  const addToCart = (item) => {
    setCartItems((current) => {
      const existingItem = current.find((cartItem) => cartItem.id === item.id)
      return existingItem
        ? current.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem,
          )
        : [...current, { ...item, quantity: 1 }]
    })
    if (item.eventName && typeof window.gtag === 'function') {
      window.gtag('event', item.eventName, {
        item_list_name: 'Weekend Lookbook',
        items: [
          {
            item_id: item.id,
            item_name: item.name,
            item_category: item.category,
            quantity: 1,
          },
        ],
      })
    }
    showNotice(`${item.name}을(를) 장바구니에 담았어요.`)
  }

  const changeCartQuantity = (id, amount) => {
    setCartItems((current) =>
      current.flatMap((item) => {
        if (item.id !== id) return [item]
        const quantity = item.quantity + amount
        return quantity > 0 ? [{ ...item, quantity }] : []
      }),
    )
  }

  const openCart = () => {
    window.history.pushState({ cart: true }, '', '#cart')
    setSelectedProduct(null)
    setIsCartOpen(true)
  }

  const removeFromCart = (id) => {
    setCartItems((current) => current.filter((item) => item.id !== id))
  }

  const changeSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length)
  }

  const toggleFavorite = (name) => {
    const isFavorite = favorites.includes(name)
    setFavorites((current) =>
      isFavorite ? current.filter((item) => item !== name) : [...current, name],
    )
    showNotice(isFavorite ? '찜 목록에서 삭제했어요.' : '찜 목록에 담았어요.')
  }

  const handleProductClick = (event, product) => {
    event.preventDefault()
    window.history.pushState({ productDetail: true }, '', `#product/${product.slug}`)
    setSelectedProduct(product)
    if (typeof window.gtag === 'function') {
      window.gtag('event', product.eventName, {
        item_list_name: 'Weekend Lookbook',
        link_url: product.link,
        item_id: product.name.toLowerCase().replace(/\s+/g, '_'),
        item_name: product.name,
        item_category: product.category,
      })
    }
  }

  const returnToProducts = () => {
    if (window.history.state?.productDetail || window.history.state?.cart) {
      window.history.back()
      return
    }
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    setSelectedProduct(null)
    setIsCartOpen(false)
  }

  return (
    <div className="mx-auto w-[calc(100%-48px)] max-w-[1160px] max-[760px]:w-[calc(100%-32px)] max-[390px]:w-[calc(100%-24px)]">
      <header className="relative z-10 bg-white">
        <div className="relative grid min-h-[65px] grid-cols-[1fr_minmax(260px,420px)_1fr] items-center border-b border-[#efeeec] max-[760px]:min-h-[58px] max-[760px]:grid-cols-[1fr_auto]">
          <a
            className="inline-flex translate-x-[58px] flex-col justify-self-center text-lg leading-[1.15] tracking-[-0.5px] text-[#242321] no-underline max-[760px]:translate-x-0 max-[760px]:justify-self-start"
            href=""
            aria-label="홈"
          >
            <span className="font-serif text-[23px] font-medium italic tracking-[-1px]">
              데일리룩
            </span>
          </a>
          <form
            className="flex h-8 items-center border-b border-[#b9b6b2] max-[760px]:col-span-2 max-[760px]:row-start-2 max-[760px]:mb-3"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              document.querySelector('#weekly-picks')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <input
              className="w-full min-w-0 border-0 bg-transparent px-2 py-[5px] text-xs text-[#383633] outline-none placeholder:text-[#aaa6a0]"
              aria-label="상품 검색"
              placeholder="찾으시는 상품을 검색해보세요"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button className="grid h-[30px] w-8 place-items-center" type="submit" aria-label="검색">
              <SearchIcon />
            </button>
          </form>
          <div className="relative col-start-3 flex items-center justify-self-end gap-4 pr-[10px] max-[760px]:col-start-2 max-[760px]:row-start-1 max-[760px]:pr-0">
            <button
              className="grid h-[30px] w-[22px] place-items-center"
              type="button"
              aria-label="로그인"
              onClick={() => showNotice('로그인 후 이용할 수 있어요.')}
            >
              <UserIcon />
            </button>
            <button
              className="relative grid h-[30px] w-[22px] place-items-center"
              type="button"
              aria-label={`장바구니 ${cartCount}개`}
              onClick={openCart}
            >
              <BagIcon />
              {cartCount > 0 && (
                <span className="absolute -right-[7px] top-0 grid h-[15px] min-w-[15px] place-items-center rounded-full bg-[#383633] px-[3px] text-[9px] text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <nav className="flex min-h-[42px] items-center gap-7 border-b border-[#e8e6e3] max-[760px]:min-h-10 max-[760px]:gap-4" aria-label="상품 카테고리">
          <button
            className="grid h-[30px] w-[22px] shrink-0 place-items-center gap-1"
            type="button"
            aria-label="메뉴 열기"
            onClick={() => showNotice('카테고리를 선택해 둘러보세요.')}
          >
            <span className="h-px w-[15px] bg-[#302f2c]" />
            <span className="h-px w-[15px] bg-[#302f2c]" />
            <span className="h-px w-[15px] bg-[#302f2c]" />
          </button>
          <div className="flex flex-1 items-center justify-between gap-4 max-[760px]:justify-start max-[760px]:gap-[22px] max-[760px]:overflow-x-auto max-[760px]:[scrollbar-width:none] max-[760px]:[&::-webkit-scrollbar]:hidden">
            {navigation.map((item) => (
              <button
                className={`relative flex items-center min-h-[42px] shrink-0 place-items-center whitespace-nowrap text-[11px] tracking-[-0.35px] text-[#44413d] max-[760px]:min-h-10 max-[760px]:text-[10px] ${activeCategory === item ? "after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-[#292724] after:content-['']" : ''}`}
                key={item}
                type="button"
                onClick={() => {
                  setActiveCategory(item)
                  document.querySelector('#weekly-picks')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                {item === '오늘출발' && <span className="mr-1 text-xs text-[#e56435]">♨</span>}
                {item}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main>
        {isCartOpen ? (
          <section className="mx-auto max-w-[1000px] py-6 pb-12 max-[760px]:py-5" aria-label="장바구니">
            <button
              className="mb-4 inline-flex items-center gap-2 bg-transparent p-0 text-xs text-[#716d67]"
              type="button"
              onClick={returnToProducts}
            >
              <span aria-hidden="true">←</span> 쇼핑 계속하기
            </button>
            <div className="mb-7 border-b border-[#e8e6e3] pb-5">
              <p className="mb-1 text-[11px] tracking-[3px] text-[#9c8c7c]">SHOPPING BAG</p>
              <h1 className="mb-2 text-[32px] font-normal tracking-[-1px] max-[760px]:text-[26px]">장바구니</h1>
              <p className="m-0 text-xs text-[#89847e]">담긴 상품 {cartCount}개</p>
            </div>
            {cartItems.length > 0 ? (
              <div className="grid grid-cols-[minmax(0,1fr)_280px] gap-8 max-[760px]:grid-cols-1 max-[760px]:gap-6">
                <div className="flex flex-col">
                  {cartItems.map((item) => (
                    <article className="flex items-center gap-4 border-b border-[#efeeec] py-4 first:pt-0" key={item.id}>
                      <img className="h-[104px] w-[84px] shrink-0 bg-[#eeece8] object-cover" src={item.image} alt={item.name} />
                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-[10px] text-[#9c8c7c]">{item.category}</p>
                        <h2 className="m-0 text-sm font-medium">{item.name}</h2>
                        <div className="mt-3 inline-flex items-center border border-[#e5e2dd]">
                          <button
                            className="h-7 w-8 bg-white text-sm"
                            type="button"
                            aria-label={`${item.name} 수량 줄이기`}
                            onClick={() => changeCartQuantity(item.id, -1)}
                          >
                            −
                          </button>
                          <span className="min-w-8 text-center text-xs" aria-label="수량">{item.quantity}</span>
                          <button
                            className="h-7 w-8 bg-white text-sm"
                            type="button"
                            aria-label={`${item.name} 수량 늘리기`}
                            onClick={() => changeCartQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        className="self-start bg-transparent px-2 py-1 text-[11px] text-[#89847e]"
                        type="button"
                        aria-label={`${item.name} 삭제`}
                        onClick={() => removeFromCart(item.id)}
                      >
                        삭제
                      </button>
                    </article>
                  ))}
                </div>
                <aside className="h-fit border border-[#e8e6e3] p-5">
                  <h2 className="mb-4 text-sm font-medium">주문 요약</h2>
                  <p className="mb-4 flex justify-between border-b border-[#efeeec] pb-4 text-xs text-[#716d67]">
                    <span>상품 수량</span>
                    <span>{cartCount}개</span>
                  </p>
                  <p className="mb-4 text-[11px] leading-relaxed text-[#89847e]">
                    상품 준비 중입니다. 
                  </p>
                  <button
                    className="w-full bg-[#292826] py-3 text-xs text-white"
                    type="button"
                    onClick={returnToProducts}
                  >
                    쇼핑 계속하기
                  </button>
                </aside>
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="mb-5 text-sm text-[#89847e]">장바구니가 비어 있어요.</p>
                <button
                  className="border border-[#d9d5cf] bg-white px-6 py-3 text-xs"
                  type="button"
                  onClick={returnToProducts}
                >
                  코디 둘러보기
                </button>
              </div>
            )}
          </section>
        ) : selectedProduct ? (
          <section className="mx-auto max-w-[1000px] py-6 pb-12 max-[760px]:py-5" aria-label={`${selectedProduct.name} 상세 정보`}>
            <button
              className="mb-4 inline-flex items-center gap-2 bg-transparent p-0 text-xs text-[#716d67]"
              type="button"
              onClick={returnToProducts}
            >
              <span aria-hidden="true">←</span> 코디 목록으로
            </button>
            <div className="mb-4">

              <h1 className="mb-1 text-[clamp(32px,3vw,48px)] font-normal leading-[1.05] tracking-[-1.5px]">
                {selectedProduct.name}
              </h1>
              <p className="m-0 text-[17px] text-[#89847e] max-[760px]:text-sm">
                {selectedProduct.detail}
              </p>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(300px,0.8fr)] gap-6 max-[760px]:grid-cols-1 max-[760px]:gap-4">
              <div className="overflow-hidden bg-[#eeece8]">
                <img
                  className="aspect-[0.8] w-full object-cover"
                  src={selectedProduct.image}
                  alt={selectedProduct.alt}
                />
              </div>
              <div className="py-2 max-[760px]:py-0">
                <div className="mb-7 flex flex-col gap-3">
                  {selectedProduct.pieces.filter((piece) => piece.image).map((piece) => (
                    <article className="flex items-center gap-4 border-b border-[#efeeec] pb-3" key={piece.category}>
                      <img className="h-[88px] w-[72px] shrink-0 bg-[#eeece8] object-cover" src={piece.image} alt={piece.name} loading="lazy" />
                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-[10px] text-[#9c8c7c]">{piece.category}</p>
                        <h2 className="m-0 text-xs font-medium">{piece.name}</h2>
                        <p className="mb-0 mt-1 text-[10px] text-[#89847e]">{piece.detail}</p>
                      </div>
                      <button
                        className="shrink-0 border border-[#d9d5cf] bg-white px-3 py-2 text-[10px] text-[#393632] transition-colors hover:bg-[#f5f3f0]"
                        type="button"
                        onClick={() => addToCart({
                          id: `piece:${selectedProduct.slug}:${piece.category}`,
                          name: piece.name,
                          category: piece.category,
                          image: piece.image,
                          eventName: piece.eventName,
                        })}
                      >
                        담기
                      </button>
                    </article>
                  ))}
                </div>
                <a
                  className="block w-full bg-[#292826] py-4 text-center text-xs text-white no-underline transition-colors hover:bg-[#45423e]"
                  href={selectedProduct.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {selectedProduct.name} 주문하기
                </a>
                <p className="mt-3 text-center text-[10px] text-[#89847e]">주문하기를 누르면 29CM 홈페이지로 이동합니다.</p>
              </div>
            </div>
          </section>
        ) : (
        <>
        <section
          className="relative h-[clamp(270px,29vw,350px)] overflow-hidden bg-[#b6b3ae] bg-cover bg-center bg-[position:center_43%] text-white max-[760px]:h-[clamp(280px,65vw,390px)] max-[760px]:bg-[position:58%_center] max-[390px]:h-[270px]"
          aria-label="이번 시즌 추천 스타일"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(33, 30, 28, .45), rgba(33, 30, 28, .05) 72%), url("${slide.image}")`,
          }}
        >
          <div
            className="absolute left-[clamp(28px,8vw,100px)] top-1/2 -translate-y-1/2 animate-[fade-in_350ms_ease_both] [text-shadow:0_1px_14px_rgb(0_0_0_/_12%)] max-[760px]:left-[25px]"
            key={activeSlide}
          >
            <p className="mb-[9px] text-[10px] font-medium tracking-[2.8px] max-[390px]:text-[8px]">
              {slide.eyebrow}
            </p>
            <h1 className="flex flex-col font-serif text-[clamp(32px,4vw,48px)] font-medium leading-[1.3] tracking-[-1.7px] max-[760px]:text-[clamp(30px,7vw,42px)] max-[390px]:text-[28px]">
              {slide.title.split('\n').map((line) => <span key={line}>{line}</span>)}
            </h1>
            <p className="my-[17px] mb-[23px] flex flex-col gap-[3px] font-serif text-sm leading-[1.65] text-white/90 max-[760px]:text-xs">
              {slide.description.split('\n').map((line) => <span key={line}>{line}</span>)}
            </p>
            <button
              className="flex items-center gap-3 bg-transparent p-0 text-xs text-white"
              type="button"
              onClick={() => {
                setActiveCategory('코디 모음')
                document.querySelector('#weekly-picks')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              코디 모아보기
              <span className="text-[17px] transition-transform duration-[180ms] hover:translate-x-1" aria-hidden="true">→</span>
            </button>
          </div>
          <button
            className="absolute left-8 top-1/2 grid h-14 w-[42px] -translate-y-1/2 place-items-center font-serif text-[42px] font-light leading-none text-white/90 transition-colors hover:text-white max-[760px]:left-1"
            type="button"
            aria-label="이전 배너"
            onClick={() => changeSlide(-1)}
          >
            ‹
          </button>
          <button
            className="absolute right-8 top-1/2 grid h-14 w-[42px] -translate-y-1/2 place-items-center font-serif text-[42px] font-light leading-none text-white/90 transition-colors hover:text-white max-[760px]:right-1"
            type="button"
            aria-label="다음 배너"
            onClick={() => changeSlide(1)}
          >
            ›
          </button>
          <div className="absolute bottom-[17px] left-1/2 flex -translate-x-1/2 gap-[7px]" aria-label="배너 선택">
            {slides.map((item, index) => (
              <button
                className={`h-1 w-7 transition-colors duration-[180ms] ${activeSlide === index ? 'bg-white' : 'bg-white/45'}`}
                key={item.eyebrow}
                type="button"
                aria-label={`${index + 1}번 배너`}
                aria-current={activeSlide === index ? 'true' : undefined}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </section>

        <section className="py-[35px] pb-14 max-[760px]:py-[30px] max-[760px]:pb-10" id="weekly-picks">
          <div className="mb-6 text-center">
            <p className="mb-1 text-[9px] tracking-[2px] text-[#9c8c7c]">WEEKEND LOOKBOOK</p>
            <h2 className="m-0 text-[19px] font-semibold tracking-[-0.7px] text-[#292826]">
              {activeCategory === '코디 모음' ? '이번 주말 뭐 입지?' : `${activeCategory} 추천 아이템`}
            </h2>
            <p className="my-2 mb-1 text-[11px] text-[#8d8984]">
              {search ? `'${search}' 검색 결과를 확인해보세요.` : '약속에 맞는 코디로 옷 고민 없이 준비하세요.'}
            </p>
            <button
              className="inline-flex items-center gap-[6px] border-0 border-b border-[#a7a29b] bg-transparent px-0 pb-0.5 text-[10px] text-[#716d67]"
              type="button"
              onClick={() => {
                setActiveCategory('코디 모음')
                setSearch('')
              }}
            >
              코디 모음 보러가기
              <span className="text-[13px] transition-transform duration-[180ms] hover:translate-x-1" aria-hidden="true">→</span>
            </button>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="grid w-full grid-cols-5 gap-[14px] max-[760px]:grid-cols-2 max-[760px]:gap-x-3 max-[760px]:gap-y-[22px]">
              {visibleProducts.map((product) => {
                const isFavorite = favorites.includes(product.name)
                return (
                  <article className="group relative min-w-0 text-left" key={product.name}>
                    <a
                      className="absolute inset-0 z-[1] rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a8066]"
                      href={`#product/${product.slug}`}
                      aria-label={`${product.name} 상품 자세히 보기`}
                      onClick={(event) => handleProductClick(event, product)}
                    />
                    <div className="relative aspect-[0.68] overflow-hidden bg-[#eeece8]">
                      <img
                        className="h-full w-full object-cover transition-transform duration-[450ms] [transition-timing-function:cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.035]"
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                      />
                      <button
                        className="absolute right-[9px] top-[9px] z-10 grid h-[29px] w-[29px] place-items-center rounded-full bg-white/90 opacity-0 transition-opacity duration-[180ms] group-hover:opacity-100 focus-visible:opacity-100 max-[760px]:opacity-100"
                        type="button"
                        aria-label={isFavorite ? `${product.name} 찜 취소` : `${product.name} 찜하기`}
                        onClick={() => toggleFavorite(product.name)}
                      >
                        <HeartIcon filled={isFavorite} />
                      </button>
                      <button
                        className="absolute bottom-2 left-2 right-2 z-10 translate-y-[5px] bg-white/90 px-[5px] py-[9px] text-[11px] text-[#292826] opacity-0 transition-[opacity,transform] duration-[180ms] group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 max-[760px]:bottom-[6px] max-[760px]:left-[6px] max-[760px]:right-[6px] max-[760px]:translate-y-0 max-[760px]:px-1 max-[760px]:py-2 max-[760px]:text-[10px] max-[760px]:opacity-100"
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: `look:${product.slug}`,
                            name: product.name,
                            category: '코디',
                            image: product.image,
                          })
                        }}
                      >
                        장바구니 담기
                      </button>
                    </div>
                    <p className="mb-0.5 mt-2 text-center text-[10px] text-[#89847e]">{product.detail}</p>
                    <h3 className="m-0 text-center text-xs font-medium tracking-[-0.3px] text-[#393632]">{product.name}</h3>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="px-3 py-12 text-center text-[13px] text-[#87817a]">
              검색 결과가 없어요. 다른 키워드로 검색해보세요.
            </p>
          )}
        </section>
        </>
        )}
      </main>



      {notice && (
        <div
          className="fixed bottom-6 right-6 z-50 animate-[rise-in_180ms_ease_both] bg-[#292826] px-5 py-[13px] text-xs text-white shadow-[0_8px_28px_rgb(0_0_0_/_15%)]"
          role="status"
        >
          {notice}
        </div>
      )}
    </div>
  )
}

export default App
