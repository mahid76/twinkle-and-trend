// src/data/products.js

export const products = [
	{
		id: 1,
		name: "Premium Cat Bag", // ← fallback name
		description:
			"আপনার স্টাইলকে দিন একদম ইউনিক টাচ এই সুপার কিউট Realistic Cat Bag দিয়ে!",
		price: 6249,
		offerPrice: 2499,
		category: "catBag",
		image:
			"/images/premium-cat-bag01_a4j8q4.webp", // ← main thumbnail
		images: [
			"/images/premium-cat-bag01_a4j8q4.webp",
			"/images/premium-cat-bag02_g8p7ae.webp",
			"/images/premium-cat-bag03_k41etr.webp",
			"/images/premium-cat-bag04_rdchah.webp",
		],
		hdImages: [
			"/images/premium-cat-bag01_a4j8q4.webp",
			"/images/premium-cat-bag02_g8p7ae.webp",
			"/images/premium-cat-bag03_k41etr.webp",
			"/images/premium-cat-bag04_rdchah.webp",
		],
		rating: 4.6,
		stock: 20,
		showStock: true,
		isBestSeller: true,

		// variants: [
		// 	{
		// 		name: "Premium Cat Bag02 — Pink Edition", // ← এই name দেখাবে
		// 		color: "Pink",
		// 		colorHex: "#FFB6C1",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 15,
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		name: "Premium Cat Bag02 — Classic White", // ← এই name দেখাবে
		// 		color: "White",
		// 		colorHex: "#FFFFFF",
		// 		price: 5200,
		// 		offerPrice: 3699,
		// 		stock: 8,
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		// name না দিলে product.name দেখাবে
		// 		color: "Brown",
		// 		colorHex: "#8B4513",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		// name না দিলে product.name দেখাবে
		// 		color: "Grey",
		// 		colorHex: "#808080",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// ],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"🐾 Ultra-Realistic Design – একদম লাইফ-লাইক ক্যাট লুক",
			"🎀 Premium Soft Fur – সুপার নরম ও আরামদায়ক ফিনিশ",
			"💼 Multi-purpose Use – পার্টি, আউটিং বা গিফট হিসেবে পারফেক্ট",
			"🎁 Perfect Gift Item – ক্যাট লাভারদের জন্য দারুণ চয়েস",
			"👜 Lightweight & Comfortable – সহজে বহনযোগ্য",
			"Size:- Big Size (XXL) With Gift Box 🎁",
		],
	},
	{
		id: 2,
		name: "Premium Cat Bag 02", // ← fallback name
		description:
			"Elegant designer handbag for women. Perfect for office and casual wear.",
		price: 4999,
		offerPrice: 3499,
		category: "catBag",
		image:
			"/images/premium-cat-bag06_ojfp3t.webp", // ← main thumbnail
		images: [
			"/images/premium-cat-bag06_ojfp3t.webp",
			"/images/premium-cat-bag05_ifiqak.webp",
			"/images/premium-cat-bag07_m3sgsv.webp",
		],
		hdImages: [
			"/images/premium-cat-bag06_ojfp3t.webp",
			"/images/premium-cat-bag05_ifiqak.webp",
			"/images/premium-cat-bag07_m3sgsv.webp",
		],
		rating: 4.6,
		stock: 20,
		isBestSeller: true,

		// variants: [
		// 	{
		// 		name: "Premium Cat Bag02 — Pink Edition", // ← এই name দেখাবে
		// 		color: "Pink",
		// 		colorHex: "#FFB6C1",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 15,
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		name: "Premium Cat Bag02 — Classic White", // ← এই name দেখাবে
		// 		color: "White",
		// 		colorHex: "#FFFFFF",
		// 		price: 5200,
		// 		offerPrice: 3699,
		// 		stock: 8,
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		// name না দিলে product.name দেখাবে
		// 		color: "Brown",
		// 		colorHex: "#8B4513",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		// name না দিলে product.name দেখাবে
		// 		color: "Grey",
		// 		colorHex: "#808080",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// ],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"Premium synthetic leather",
			"Gold-plated hardware",
			"Interior zip pocket",
			"Dimensions: 28x18x12 cm",
		],
	},
	{
		id: 3,
		name: "Premium Cat Bag 03", // ← fallback name
		description:
			"Elegant designer handbag for women. Perfect for office and casual wear.",
		price: 4999,
		offerPrice: 3499,
		category: "catBag",
		image:
			"/images/premium-cat-bag05_ifiqak.webp", // ← main thumbnail
		images: [
			"/images/premium-cat-bag05_ifiqak.webp",
			"/images/premium-cat-bag05_ifiqak.webp",
			"/images/premium-cat-bag07_m3sgsv.webp",
		],
		hdImages: [
			"/images/premium-cat-bag05_ifiqak.webp",
			"/images/premium-cat-bag05_ifiqak.webp",
			"/images/premium-cat-bag07_m3sgsv.webp",
		],
		rating: 4.6,
		stock: 20,
		isBestSeller: true,

		// variants: [
		// 	{
		// 		name: "Premium Cat Bag02 — Pink Edition", // ← এই name দেখাবে
		// 		color: "Pink",
		// 		colorHex: "#FFB6C1",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 15,
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		name: "Premium Cat Bag02 — Classic White", // ← এই name দেখাবে
		// 		color: "White",
		// 		colorHex: "#FFFFFF",
		// 		price: 5200,
		// 		offerPrice: 3699,
		// 		stock: 8,
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		// name না দিলে product.name দেখাবে
		// 		color: "Brown",
		// 		colorHex: "#8B4513",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// 	{
		// 		// name না দিলে product.name দেখাবে
		// 		color: "Grey",
		// 		colorHex: "#808080",
		// 		price: 4999,
		// 		offerPrice: 3499,
		// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["", ""],
		// 		hdImages: ["", ""],
		// 	},
		// ],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"Premium synthetic leather",
			"Gold-plated hardware",
			"Interior zip pocket",
			"Dimensions: 28x18x12 cm",
		],
	},

	{
		id: 4,
		name: "Labubu Doll Backpack", // ← fallback name
		description:
			"আপনার দৈনন্দিন স্টাইলকে আরও আকর্ষণীয় ও ইউনিক করে তুলতে নিয়ে আসুন এই Adorable Labubu Doll Backpack..",
		price: 1250,
		// offerPrice: 3499,
		category: "bags",
		image:
			"/images/labubu-bag01_txmfyi.webp", // ← main thumbnail
		images: [
			"/images/labubu-bag01_txmfyi.webp",
		],
		hdImages: [
			"/images/labubu-bag01_txmfyi.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: true,

		variants: [
			{
				name: "Labubu Doll Backpack Pink", // ← এই name দেখাবে
				color: "Pink",
				colorHex: "#FFB6C1",
				price: 1250,
				// offerPrice: 3499,
				stock: 15,
				images: [
					"/images/labubu-bag01_txmfyi.webp",
				],
				hdImages: [
					"/images/labubu-bag01_txmfyi.webp",
				],
			},
			{
				name: "Labubu Doll Backpack Grey", // ← এই name দেখাবে
				color: "Grey",
				colorHex: "#808080",
				price: 1250,
				// offerPrice: 3699,
				stock: 8,
				images: [
					"/images/labubu-bag02_y2qrlv.webp",
				],
				hdImages: [
					"/images/labubu-bag02_y2qrlv.webp",
				],
			},
			{
				name: "Labubu Doll Backpack Green ",
				color: "Green",
				colorHex: "#008000",
				price: 1250,
				// offerPrice: 3499,
				stock: 0, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/labubu-bag03_a5pyxm.webp",
				],
				hdImages: [
					"/images/labubu-bag03_a5pyxm.webp",
				],
			},
			{
				name: "Labubu Doll Backpack Light Blue ",
				color: "Light Blue",
				colorHex: "#ADD8E6",
				price: 1250,
				// offerPrice: 3499,
				stock: 20, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/labubu-bag04_lafzfj.webp",
				],
				hdImages: [
					"/images/labubu-bag04_lafzfj.webp",
				],
			},
			{
				name: "Labubu Doll Backpack Coffee ",
				color: "Coffee",
				colorHex: "#6F4E37",
				price: 1250,
				// offerPrice: 3499,
				stock: 20, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/labubu-bag05_x3iqta.webp",
				],
				hdImages: [
					"/images/labubu-bag05_x3iqta.webp",
				],
			},
		],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"সাইজ: মিডিয়াম (হালকা ও সহজে বহনযোগ্য)",
			"🎨 কালার: গোলাপি, সবুজ,  আকাশি, কফি, গ্রে । ",
		],
	},
	{
		id: 5,
		name: "Cat Hand Bag", // ← fallback name
		description:
			"আপনার দৈনন্দিন স্টাইলকে আরও আকর্ষণীয় করতে নিয়ে আসুন, নরম ফ্লাফি ডিজাইন, সুন্দর ক্যাট ফেস এবং ট্রেন্ডি লুক- Cat Hand Bag",
		price: 1250,
		// offerPrice: 3499,
		category: "bags",
		image:
			"/images/cat-handbag_i1jm9r.webp", // ← main thumbnail
		images: [
			"/images/cat-handbag01_yki5vl.webp",
		],
		hdImages: [
			"/images/cat-handbag01_yki5vl.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		variants: [
			{
				name: "Cat Hand Bag White", // ← এই name দেখাবে
				color: "White",
				colorHex: "#FFFFFF",
				price: 1250,
				// offerPrice: 3499,
				stock: 15,
				images: [
					"/images/cat-handbag02_vkcibx.webp",
					"/images/cat-handbag03_ndwe9z.webp",
				],
				hdImages: [
					"/images/cat-handbag02_vkcibx.webp",
					"/images/cat-handbag03_ndwe9z.webp",
				],
			},
			{
				name: "Cat Hand Bag Grey", // ← এই name দেখাবে
				color: "Grey",
				colorHex: "#808080",
				price: 1250,
				// offerPrice: 3699,
				stock: 8,
				images: [
					"/images/cat-handbag01_yki5vl.webp",
				],
				hdImages: [
					"/images/cat-handbag01_yki5vl.webp",
				],
			},

			{
				name: "Cat Hand Bag Yellow ",
				color: "Yellow",
				colorHex: "#FFFF00",
				price: 1250,
				// offerPrice: 3499,
				stock: 20, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/cat-handbag04_mob3di.webp",
					"/images/cat-handbag05_utmlnb.webp",
				],
				hdImages: [
					"/images/cat-handbag04_mob3di.webp",
					"/images/cat-handbag05_utmlnb.webp",
				],
			},
		],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"প্রিমিয়াম সফট ফার ম্যাটেরিয়াল – হাতে নিলেই ভালো লাগবে",
			"কিউট ক্যাট ডিজাইন – সবার নজর কাড়বে সহজেই",
			"হালকা ওজন – সারাদিন বহন করতে আরামদায়ক",
			"স্ট্রং জিপার ও স্ট্র্যাপ – টেকসই ও নিরাপদ",
			"ছোট প্রয়োজনীয় জিনিস রাখার জন্য পারফেক্ট",
			"🎨 কালার:🟡 ইয়েলো | ⚪ হোয়াইট | ⚫ গ্রে",
		],
	},

	{
		id: 6,
		name: "Premium Cat Plush Toy", // ← fallback name
		description: "🧸 সুপার সফট ও হাই কোয়ালিটি প্লাশ ম্যাটেরিয়াল",
		price: 450,
		offerPrice: 3499,
		category: "toys",
		image:
			"/images/Premium-Cat-Plush-Toy_m57aub.webp", // ← main thumbnail
		images: [
			"/images/Premium-Cat-Plush-Toy01_pq0dcj.webp",
			"/images/Premium-Cat-Plush-Toy02_v5hjr8.webp",
			"/images/Premium-Cat-Plush-Toy03_qtj1zd.webp",
		],
		hdImages: [
			"/images/Premium-Cat-Plush-Toy01_pq0dcj.webp",
			"/images/Premium-Cat-Plush-Toy02_v5hjr8.webp",
			"/images/Premium-Cat-Plush-Toy03_qtj1zd.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: true,

		// variants: [
		// 	{
		// 		name: "Cat Hand Bag White", // ← এই name দেখাবে
		// 		color: "White",
		// 		colorHex: "#FFFFFF",
		// 		price: 1250,
		// 		offerPrice: 3499,
		// 		stock: 15,
		// 		images: ["/images/cat-handbag02_vkcibx.webp", "/images/cat-handbag03_ndwe9z.webp"],
		// 		hdImages: ["/images/cat-handbag02_vkcibx.webp", "/images/cat-handbag03_ndwe9z.webp"],
		// 	},
		// 	{
		// 		name: "Cat Hand Bag Grey", // ← এই name দেখাবে
		// 		color: "Grey",
		// 		colorHex: "#808080",
		// 		price: 1250,
		// 		offerPrice: 3699,
		// 		stock: 8,
		// 		images: [ "/images/cat-handbag01_yki5vl.webp"],
		// 		hdImages: [ "/images/cat-handbag01_yki5vl.webp"],
		// 	},
		// 	{
		// 		name: "Labubu Doll Backpack Green ",
		// 		color: "Green",
		// 		colorHex: "#008000",
		// 		price: 1250,
		// 		offerPrice: 3499,
		// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["/images/labubu-bag03_a5pyxm.webp"],
		// 		hdImages: ["/images/labubu-bag03_a5pyxm.webp"],
		// 	},
		// 	{
		// 		name: "Cat Hand Bag Yellow ",
		// 		color: "Yellow",
		// 		colorHex: "#FFFF00",
		// 		price: 1250,
		// 		offerPrice: 3499,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["/images/cat-handbag04_mob3di.webp" , "/images/cat-handbag05_utmlnb.webp"],
		// 		hdImages: [/images/cat-handbag04_mob3di.webp" , "/images/cat-handbag05_utmlnb.webp"],
		// 	},
		// 	{
		// 		name: "Labubu Doll Backpack Coffee ",
		// 		color: "Coffee",
		// 		colorHex: "#6F4E37",
		// 		price: 1250,
		// 		offerPrice: 3499,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: ["/images/labubu-bag05_x3iqta.webp"],
		// 		hdImages: ["/images/labubu-bag05_x3iqta.webp"],
		// 	},
		// ],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"🧸 সুপার সফট ও হাই কোয়ালিটি প্লাশ ম্যাটেরিয়াল",
			"😻 কিউট ও রিয়ালিস্টিক ডিজাইন",
			"🎁 গিফট দেওয়ার জন্য পারফেক্ট (বয়ফ্রেন্ড/গার্লফ্রেন্ড/বন্ধুদের জন্য)",
			"🛋️ হোম ডেকর বা বেড ডেকোরেশন হিসেবে ব্যবহারযোগ্য",
			"👶 শিশু থেকে বড় সবাই ব্যবহার করতে পারবে",
			"উচ্চতা ও দৈর্ঘ্য – মাঝারি",
		],
	},

	{
		id: 7,
		name: "Bunny Bottle Bag", // ← fallback name
		description: `🐰✨ কিউট Bunny Bottle Bag – স্টাইল আর ইউটিলিটির পারফেক্ট কম্বো! 
		✨🐻এটা শুধু একটি পানির বোতল নয়, বরং একটি ফ্যাশন স্টেটমেন্ট!`,
		price: 1250,
		// offerPrice: 1250,
		category: "drinkWare",
		image:
			"/images/BunnyBottle_gido9t.webp", // ← main thumbnail
		images: [
			"/images/BunnyBottle01_pd9bar.webp",
		],
		hdImages: [
			"/images/BunnyBottle01_pd9bar.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: true,

		variants: [
			{
				name: "Bunny Bottle Bag Pink", // ← এই name দেখাবে
				color: "Pink",
				colorHex: "#FFC0CB",
				price: 1250,
				// offerPrice: 3499,
				stock: 15,
				images: [
					"/images/BunnyBottle01_pd9bar.webp",
				],
				hdImages: [
					"/images/BunnyBottle01_pd9bar.webp",
				],
			},
			{
				name: "Bunny Bottle Bag White", // ← এই name দেখাবে
				color: "White",
				colorHex: "#FFFFFF",
				price: 1250,
				// offerPrice: 3699,
				stock: 8,
				images: [
					"/images/BunnyBottle02_wd9whp.webp",
				],
				hdImages: [
					"/images/BunnyBottle02_wd9whp.webp",
				],
			},
			{
				name: "Bunny Bottle Bag Green ",
				color: "Green",
				colorHex: "#008000",
				price: 1250,
				// offerPrice: 3499,
				stock: 0, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/BunnyBottle04_jjedpz.webp",
				],
				hdImages: [
					"/images/BunnyBottle04_jjedpz.webp",
				],
			},
			{
				name: "Cat Hand Bag Black ",
				color: "Black",
				colorHex: "#000000",
				price: 1250,
				// offerPrice: 3499,
				stock: 20, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/BunnyBottle03_kl1msd.webp",
				],
				hdImages: [
					"/images/BunnyBottle03_kl1msd.webp",
				],
			},
		],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"	✔️ প্রিমিয়াম কোয়ালিটি ট্রান্সপারেন্ট বোতল",
			"✔️ কিউট Bunny & Bear ডেকোরেশন 🐰🐻",
			"✔️ স্টাইলিশ পার্ল ও চেইন স্ট্র্যাপ – ক্যারি করা সহজ",
			"✔️ লিক-প্রুফ ডিজাইন 💧",
			"✔️ লাইটওয়েট ও ডিউরেবল",
			"🎨 কালার :- গোলাপি, সাদা, সবুজ, কালো",
		],
	},

	{
		id: 8,
		name: "Digital Tasbih Counter", // ← fallback name
		description: `✔️ ডিজিটাল তসবিহ কাউন্টার (Finger Ring Style)
				 ✔️ প্রিমিয়াম কোয়ালিটি ক্রিস্টাল তসবিহ 📿
				 ✔️ সুন্দর গিফট বক্স 🎁
`,
		price: 1999,
		offerPrice: 1500,
		category: "digitalPrayerTasbih",
		image:
			"/images/Tashbih_qjvbrr.webp", // ← main thumbnail
		images: [
			"/images/Tashbih_2_vhsrlt.webp",
		],
		hdImages: [
			"/images/Tashbih_2_vhsrlt.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		variants: [
			{
				name: "Tashbih Pink & Purple", // ← এই name দেখাবে
				color: "Pink & Purple",
				colorHex: "#FFC0CB",
				price: 1999,
				offerPrice: 1500,
				stock: 15,
				images: [
					"/images/Tashbih_2_vhsrlt.webp",
				],
				hdImages: [
					"/images/Tashbih_2_vhsrlt.webp",
				],
			},
			{
				name: "Tashbih Black & White", // ← এই name দেখাবে
				color: "Black & White",
				colorHex: "#FFFFFF",
				price: 1999,
				offerPrice: 1500,
				stock: 8,
				images: [
					"/images/Tashbih_4_dxuxxm.webp",
				],
				hdImages: [
					"/images/Tashbih_4_dxuxxm.webp",
				],
			},
			{
				name: "Tashbih Red & Grey",
				color: "Red & Grey",
				colorHex: "#FF0000",
				price: 1999,
				offerPrice: 1500,
				stock: 20, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/Tashbih_5_oivhi8.webp",
				],
				hdImages: [
					"/images/Tashbih_5_oivhi8.webp",
				],
			},
			{
				name: "Tashbih Yellow & Orange",
				color: "Yellow & Orange",
				colorHex: "#FFFF00",
				price: 1999,
				offerPrice: 1500,
				stock: 20, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/Tashbih_3_lqves0.webp",
				],
				hdImages: [
					"/images/Tashbih_3_lqves0.webp",
				],
			},
			{
				name: "Tashbih Blue ",
				color: "Blue",
				colorHex: "#4169E1",
				price: 1999,
				offerPrice: 1500,
				stock: 20, // ← 0 হলে swatch এ cross দেখাবে
				images: [
					"/images/Tashbih_1_xk5xu9.webp",
				],
				hdImages: [
					"/images/Tashbih_1_xk5xu9.webp",
				],
			},
		],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"সহজে জিকির কাউন্ট করার সুবিধা",
			"LCD ডিসপ্লে – স্পষ্ট নাম্বার দেখা যায়",
			"লাইটওয়েট ও কমফোর্টেবল ডিজাইন",
			"স্টাইলিশ স্টোন ও পার্ল ডেকোরেশন ✨",
			"লাইটওয়েট ও ডিউরেবল",
			"বিভিন্ন আকর্ষণীয় কালার অপশন",
		],
	},
	{
		id: 9,
		name: "Luxury Floral Tumbler", // ← fallback name
		description: `🌸💖 Luxury Floral Tumbler – স্টাইলের সাথে হাইড্রেশন! 💖🌸`,
		price: 3850,
		// offerPrice: 1500,
		category: "drinkWare",
		image:
			"/images/LuxuryFloralTumbler_6_tannch.webp", // ← main thumbnail
		images: [
			"/images/LuxuryFloralTumbler_6_tannch.webp",
			"/images/LuxuryFloralTumbler_4_erjezt.webp",
			"/images/LuxuryFloralTumbler_5_yyvl1y.webp",
			"/images/LuxuryFloralTumbler_7_maghjk.webp",
			"/images/LuxuryFloralTumbler_1_c1jtdj.webp",
			"/images/LuxuryFloralTumbler_3_d44bfj.webp",
			"/images/LuxuryFloralTumbler_2_nrya56.webp",
			"/images/LuxuryFloralTumbler_4_erjezt.webp",
		],
		hdImages: [
			"/images/LuxuryFloralTumbler_6_tannch.webp",
			"/images/LuxuryFloralTumbler_4_erjezt.webp",
			"/images/LuxuryFloralTumbler_5_yyvl1y.webp",
			"/images/LuxuryFloralTumbler_7_maghjk.webp",
			"/images/LuxuryFloralTumbler_1_c1jtdj.webp",
			"/images/LuxuryFloralTumbler_3_d44bfj.webp",
			"/images/LuxuryFloralTumbler_2_nrya56.webp",
			"/images/LuxuryFloralTumbler_4_erjezt.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		// variants: [
		// 	{
		// 		name: "Tashbih Pink & Purple", // ← এই name দেখাবে
		// 		color: "Pink & Purple",
		// 		colorHex: "#FFC0CB",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 15,
		// 		images: [
		// 			"/images/Tashbih_2_vhsrlt.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_2_vhsrlt.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Black & White", // ← এই name দেখাবে
		// 		color: "Black & White",
		// 		colorHex: "#FFFFFF",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 8,
		// 		images: [
		// 			"/images/Tashbih_4_dxuxxm.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_4_dxuxxm.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Red & Grey",
		// 		color: "Red & Grey",
		// 		colorHex: "#FF0000",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: [
		// 			"/images/Tashbih_5_oivhi8.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_5_oivhi8.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Yellow & Orange",
		// 		color: "Yellow & Orange",
		// 		colorHex: "#FFFF00",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: [
		// 			"/images/Tashbih_3_lqves0.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_3_lqves0.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Blue ",
		// 		color: "Blue",
		// 		colorHex: "#4169E1",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: [
		// 			"/images/Tashbih_1_xk5xu9.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_1_xk5xu9.webp",
		// 		],
		// 	},
		// ],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"প্রিমিয়াম কোয়ালিটি টাম্বলার (High Quality Material)",
			"স্টাইলিশ Floral ডিজাইন 🌸",
			"বড় ক্যাপাসিটি – সারাদিন হাইড্রেশন 💧",
			"স্ট্র সহ – সহজে ড্রিংক করা যায়",
			"স্ট্রং হ্যান্ডেল – ক্যারি করা খুবই কমফোর্টেবল",
			"লিক-প্রুফ ও ডিউরেবল",
		],
	},
	{
		id: 10,
		name: "Mini Fluffy Cat Bag", // ← fallback name
		description: `🐱💖 Mini Fluffy Cat Bag – কিউটনেসের নতুন লেভেল! 💖🐱`,
		price: 3250,
		// offerPrice: 1500,
		category: "catBag",
		image:
			"/images/MiniFluffyCatBag_3_hg8k6o.webp", // ← main thumbnail
		images: [
			"/images/MiniFluffyCatBag_3_hg8k6o.webp",
			"/images/MiniFluffyCatBag_5_ldmesj.webp",
			"/images/MiniFluffyCatBag_4_lkelxn.webp",
			"/images/MiniFluffyCatBag_1_a3odza.webp",
			"/images/MiniFluffyCatBag_2_lhmem5.webp",
		],
		hdImages: [
			"/images/MiniFluffyCatBag_3_hg8k6o.webp",
			"/images/MiniFluffyCatBag_5_ldmesj.webp",
			"/images/MiniFluffyCatBag_4_lkelxn.webp",
			"/images/MiniFluffyCatBag_1_a3odza.webp",
			"/images/MiniFluffyCatBag_2_lhmem5.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		// variants: [
		// 	{
		// 		name: "Tashbih Pink & Purple", // ← এই name দেখাবে
		// 		color: "Pink & Purple",
		// 		colorHex: "#FFC0CB",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 15,
		// 		images: [
		// 			"/images/Tashbih_2_vhsrlt.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_2_vhsrlt.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Black & White", // ← এই name দেখাবে
		// 		color: "Black & White",
		// 		colorHex: "#FFFFFF",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 8,
		// 		images: [
		// 			"/images/Tashbih_4_dxuxxm.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_4_dxuxxm.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Red & Grey",
		// 		color: "Red & Grey",
		// 		colorHex: "#FF0000",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: [
		// 			"/images/Tashbih_5_oivhi8.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_5_oivhi8.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Yellow & Orange",
		// 		color: "Yellow & Orange",
		// 		colorHex: "#FFFF00",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: [
		// 			"/images/Tashbih_3_lqves0.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_3_lqves0.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Tashbih Blue ",
		// 		color: "Blue",
		// 		colorHex: "#4169E1",
		// 		price: 1999,
		// 		offerPrice: 1500,
		// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
		// 		images: [
		// 			"/images/Tashbih_1_xk5xu9.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/Tashbih_1_xk5xu9.webp",
		// 		],
		// 	},
		// ],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"সুপার সফট ফ্লাফি ফার – একদম টেডি টাইপ ফিল 🧸",
			"কিউট ক্যাট ডিজাইন 🐱",
			" লাইটওয়েট ও সহজে ক্যারি করা যায়",
			"ডেইলি ইউজ + স্টাইলিশ আউটিং এর জন্য পারফেক্ট",
			" ইউনিক ডিজাইন – সবার থেকে আলাদা লুক",
		],
	},
	{
		id: 11,
		name: "Mini Coin Pouch Keychain", // ← fallback name
		description: `💖 Cute Mini Coin Pouch Keychain - 
 – কিউটনেসের নতুন লেভেল! 💖🐱
`,
		price: 350,
		// offerPrice: 1500,
		category: "toys",
		image:
			"/images/cat-key-chain_1_xb8khd.webp", // ← main thumbnail
		images: [
			"/images/cat-key-chain_1_xb8khd.webp",
		],
		hdImages: [
			"/images/cat-key-chain_1_xb8khd.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		variants: [
			{
				name: "Mini Coin Pouch Keychain Pink", // ← এই name দেখাবে
				color: "Pink",
				colorHex: "#FFC0CB",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
				hdImages: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
			},
			{
				name: "Mini Coin Pouch Keychain Purple", // ← এই name দেখাবে
				color: "Purple",
				colorHex: "#800080 ",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
				hdImages: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
			},
			{
				name: "Mini Coin Pouch Keychain Orange", // ← এই name দেখাবে
				color: "Orange",
				colorHex: "#FFA500",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
				hdImages: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
			},
			{
				name: "Mini Coin Pouch Keychain Green", // ← এই name দেখাবে
				color: "Green",
				colorHex: "#008000",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
				hdImages: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
			},
			{
				name: "Mini Coin Pouch Keychain Black", // ← এই name দেখাবে
				color: "Black",
				colorHex: "#000000",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
				hdImages: [
					"/images/cat-key-chain_1_xb8khd.webp",
				],
			},
		],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"🐻 Super cute cartoon design (bear & space theme)",
			"🎀 Premium soft silicone material – টেকসই ও সহজে পরিষ্কার করা যায়",
			"🔑 Keychain + mini pouch – 2 in 1 ফাংশনাল ডিজাইন",
			"💰 ছোট কয়েন, ইয়ারফোন, লিপ বাম রাখার জন্য পারফেক্ট",
			" 🌈 Multiple vibrant colors – আপনার পছন্দমতো বেছে নিন🎨 ইউনিক ডিজাইন – সবার থেকে আলাদা লুক",
		],
	},
	{
		id: 12,
		name: "Mini Coin Pouch Keychain 2", // ← fallback name
		description: `💖 Cute Mini Coin Pouch Keychain - 
 – কিউটনেসের নতুন লেভেল! 💖🐱
`,
		price: 350,
		// offerPrice: 1500,
		category: "toys",
		image:
			"/images/cat-key-chain_2_oiagbh.webp", // ← main thumbnail
		images: [
			"/images/cat-key-chain_2_oiagbh.webp",
		],
		hdImages: [
			"/images/cat-key-chain_2_oiagbh.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		variants: [
			{
				name: "Mini Coin Pouch Keychain2 Pink", // ← এই name দেখাবে
				color: "Pink",
				colorHex: "#FFC0CB",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
				hdImages: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
			},
			{
				name: "Mini Coin Pouch Keychain2 Purple", // ← এই name দেখাবে
				color: "Purple",
				colorHex: "#800080 ",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
				hdImages: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
			},
			{
				name: "Mini Coin Pouch Keychain2 Yellow", // ← এই name দেখাবে
				color: "Yellow",
				colorHex: "#FFFF00",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
				hdImages: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
			},
			{
				name: "Mini Coin Pouch Keychain2 Sky", // ← এই name দেখাবে
				color: "Sky",
				colorHex: "#87CEEB",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
				hdImages: [
					"/images/cat-key-chain_2_oiagbh.webp",
				],
			},
		],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"🐻 Super cute cartoon design (bear & space theme)",
			"🎀 Premium soft silicone material – টেকসই ও সহজে পরিষ্কার করা যায়",
			"🔑 Keychain + mini pouch – 2 in 1 ফাংশনাল ডিজাইন",
			"💰 ছোট কয়েন, ইয়ারফোন, লিপ বাম রাখার জন্য পারফেক্ট",
			" 🌈 Multiple vibrant colors – আপনার পছন্দমতো বেছে নিন🎨 ইউনিক ডিজাইন – সবার থেকে আলাদা লুক",
		],
	},
	{
		id: 13,
		name: "Mini Lighting Keychain", // ← fallback name
		description: `💖 Cute Mini Lighting Keychain - 
 – কিউটনেসের নতুন লেভেল! 💖🐱
`,
		price: 350,
		// offerPrice: 1500,
		category: "toys",
		image:
			"/images/cat-key-chain_3_th0ewp.webp", // ← main thumbnail
		images: [
			"/images/cat-key-chain_3_th0ewp.webp",
			"/images/cat-key-chain_ztahiu.webp",
		],
		hdImages: [
			"/images/cat-key-chain_3_th0ewp.webp",
			"/images/cat-key-chain_ztahiu.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		variants: [
			{
				name: "Mini Lighting Keychain Pink", // ← এই name দেখাবে
				color: "Pink",
				colorHex: "#FFC0CB",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
				hdImages: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
			},
			{
				name: "Mini Lighting Keychain Grey", // ← এই name দেখাবে
				color: "Grey",
				colorHex: "#808080",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
				hdImages: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
			},
			{
				name: "Mini Lighting Keychain Yellow", // ← এই name দেখাবে
				color: "Yellow",
				colorHex: "#FFFF00",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
				hdImages: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
			},
			{
				name: "Mini Lighting Keychain Black", // ← এই name দেখাবে
				color: "Black",
				colorHex: "#000000",
				price: 350,
				// offerPrice: 1500,
				stock: 15,
				images: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
				hdImages: [
					"/images/cat-key-chain_3_th0ewp.webp",
					"/images/cat-key-chain_ztahiu.webp",
				],
			},
		],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"🐻 Super cute cartoon design (bear & space theme)",
			"🎀 Premium soft silicone material – টেকসই ও সহজে পরিষ্কার করা যায়",
			"🔑 Keychain + mini pouch – 2 in 1 ফাংশনাল ডিজাইন",
			"💰 ছোট কয়েন, ইয়ারফোন, লিপ বাম রাখার জন্য পারফেক্ট",
			" 🌈 Multiple vibrant colors – আপনার পছন্দমতো বেছে নিন🎨 ইউনিক ডিজাইন – সবার থেকে আলাদা লুক",
		],
	},
	{
		id: 14,
		name: "Fan Hats", // ← fallback name
		description: `💖 Cute Cute  Fan Hats – কিউটনেসের নতুন লেভেল! 💖🐱
`,
		price: 750,
		// offerPrice: 1500,
		category: "toys",
		image:
			"/images/FanHats_le8sbi.webp", // ← main thumbnail
		images: [
			"/images/FanHats_le8sbi.webp",
		],
		hdImages: [
			"/images/FanHats_le8sbi.webp",
		],
		rating: 4.0,
		stock: 20,
		isBestSeller: false,

		// variants: [
		// 	{
		// 		name: "Mini Lighting Keychain Pink", // ← এই name দেখাবে
		// 		color: "Pink",
		// 		colorHex: "#FFC0CB",
		// 		price: 350,
		// 		// offerPrice: 1500,
		// 		stock: 15,
		// 		images: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Mini Lighting Keychain Grey", // ← এই name দেখাবে
		// 		color: "Grey",
		// 		colorHex: "#808080",
		// 		price: 350,
		// 		// offerPrice: 1500,
		// 		stock: 15,
		// 		images: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Mini Lighting Keychain Yellow", // ← এই name দেখাবে
		// 		color: "Yellow",
		// 		colorHex: "#FFFF00",
		// 		price: 350,
		// 		// offerPrice: 1500,
		// 		stock: 15,
		// 		images: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 	},
		// 	{
		// 		name: "Mini Lighting Keychain Black", // ← এই name দেখাবে
		// 		color: "Black",
		// 		colorHex: "#000000",
		// 		price: 350,
		// 		// offerPrice: 1500,
		// 		stock: 15,
		// 		images: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 		hdImages: [
		// 			"/images/cat-key-chain_3_th0ewp.webp",
		// 			"/images/cat-key-chain_ztahiu.webp",
		// 		],
		// 	},
		// ],

		// ✅ SIZES যোগ করার উদাহরণ:
		// extraPrice = 0 হলে base price ই থাকবে
		// extraPrice > 0 হলে সেটা যোগ হবে
		// sizes: [
		// 	{ label: "S", stock: 10, extraPrice: 0 },
		// 	{ label: "M", stock: 15, extraPrice: 0 },
		// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
		// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
		// ],

		features: [
			"Kuromi ও কিউট র‍্যাবিট থিমের আকর্ষণীয় ডিজাইন, যা দেখলেই মন ভালো হয়ে যাবে।",
			"সামনের ছোট ফ্যানটি আপনাকে দেবে ঠাণ্ডা হাওয়ার ফ্রেশ ফিল—গরমের দিনে পারফেক্ট!",
			"হালকা ও আরামদায়ক, দীর্ঘ সময় ব্যবহার করলেও অস্বস্তি হবে না।",
			"সহজে চার্জ দিয়ে বারবার ব্যবহার করা যায়।",
		],
	},
];

// Helper Functions
export const getProductById = (id) => {
	return products.find((product) => product.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
	return products.filter((product) => product.category === category);
};

export const getProductsByPriceRange = (min, max) => {
	return products.filter(
		(product) => product.price >= min && product.price <= max,
	);
};

export const searchProducts = (query) => {
	const lowerQuery = query.toLowerCase();
	return products.filter(
		(product) =>
			product.name.toLowerCase().includes(lowerQuery) ||
			product.description.toLowerCase().includes(lowerQuery) ||
			product.category.toLowerCase().includes(lowerQuery),
	);
};

export const getCategories = () => {
	return [...new Set(products.map((p) => p.category))];
};

export const getProductsByRating = (minRating) => {
	return products.filter((product) => product.rating >= minRating);
};

export const getLowStockProducts = (threshold = 10) => {
	return products.filter(
		(product) => product.stock <= threshold && product.stock > 0,
	);
};

export const getOutOfStockProducts = () => {
	return products.filter((product) => product.stock === 0);
};

// ✅ UPDATED: Best Sellers based on isBestSeller flag
export const getBestSellers = () => {
	return products
		.filter((product) => product.isBestSeller === true && product.stock > 0)
		.slice(0, 5);
};

export const getNewArrivals = () => {
	return products.sort((a, b) => b.id - a.id).slice(0, 6);
};

export const getFeaturedProducts = () => {
	return products
		.filter((product) => product.rating >= 4.5 && product.stock > 0)
		.sort((a, b) => b.rating - a.rating)
		.slice(0, 8);
};

// ✅ NEW: Get Products with Offers
export const getProductsWithOffers = () => {
	return products.filter(
		(product) => product.offerPrice && product.offerPrice < product.price,
	);
};

// ✅ NEW: Calculate Discount Percentage
export const getDiscountPercentage = (originalPrice, offerPrice) => {
	if (!offerPrice || offerPrice >= originalPrice) return 0;
	return Math.round(((originalPrice - offerPrice) / originalPrice) * 100);
};

// {
// 	id: 8,
// 	name: "Tashbih", // ← fallback name
// 	description:
// 			 `🐰✨ কিউট Tashbih `,
// 	price: 1999,
// 	offerPrice: 1500,
// 	category: "digitalPrayerTasbih",
// 	image:
// 		"/images/Tashbih_qjvbrr.webp", // ← main thumbnail
// 	images: [
// 		"/images/Tashbih_2_vhsrlt.webp",
// 	],
// 	hdImages: [
// 		"/images/Tashbih_2_vhsrlt.webp",
// 	],
// 	rating: 4.0,
// 	stock: 20,
// 	isBestSeller: false,

// 	// variants: [
// 	// 	{
// 	// 		name: "Tashbih Pink & Purple", // ← এই name দেখাবে
// 	// 		color: "Pink",
// 	// 		colorHex: "#FFC0CB",
// 	// 		price: 1999,
// 	// 		offerPrice: 1500,
// 	// 		stock: 15,
// 	// 		images: ["/images/Tashbih_2_vhsrlt.webp"],
// 	// 		hdImages: ["/images/Tashbih_2_vhsrlt.webp"],
// 	// 	},
// 	// 	{
// 	// 		name: "Tashbih Black & White", // ← এই name দেখাবে
// 	// 		color: "White",
// 	// 		colorHex: "#FFFFFF",
// 	// 		price: 1999,
// 	// 		offerPrice: 1500,
// 	// 		stock: 8,
// 	// 		images: [ "/images/Tashbih_4_dxuxxm.webp"],
// 	// 		hdImages: [ "/images/Tashbih_4_dxuxxm.webp"],
// 	// 	},
// 	// 	{
// 	// 		name: "Tashbih Red & Grey",
// 	// 		color: "Red & Grey",
// 	// 		colorHex: "#FF0000",
// 	// 		price: 1999,
// 	// 		offerPrice: 1500,
// 	// 		stock: 0, // ← 0 হলে swatch এ cross দেখাবে
// 	// 		images: ["/images/Tashbih_5_oivhi8.webp"],
// 	// 		hdImages: ["/images/Tashbih_5_oivhi8.webp"],
// 	// 	},
// 	// 	{
// 	// 		name: "Tashbih Yellow & Orange",
// 	// 		color: "Yellow & Orange",
// 	// 		colorHex: "#FFFF00",
// 	// 		price: 1999,
// 	// 		offerPrice: 1500,
// 	// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
// 	// 		images: ["/images/Tashbih_3_lqves0.webp"],
// 	// 		hdImages: ["/images/Tashbih_3_lqves0.webp"],
// 	// 	},
// 	// 	{
// 	// 		name: "Tashbih Blue ",
// 	// 		color: "Blue",
// 	// 		colorHex: "#4169E1",
// 	// 		price: 1999,
// 	// 		offerPrice: 1500,
// 	// 		stock: 20, // ← 0 হলে swatch এ cross দেখাবে
// 	// 		images: ["/images/Tashbih_1_xk5xu9.webp"],
// 	// 		hdImages: ["/images/Tashbih_1_xk5xu9.webp"],
// 	// 	},
// 	// ],

// 	// ✅ SIZES যোগ করার উদাহরণ:
// 	// extraPrice = 0 হলে base price ই থাকবে
// 	// extraPrice > 0 হলে সেটা যোগ হবে
// 	// sizes: [
// 	// 	{ label: "S", stock: 10, extraPrice: 0 },
// 	// 	{ label: "M", stock: 15, extraPrice: 0 },
// 	// 	{ label: "L", stock: 8, extraPrice: 200 }, // L size এ +200 টাকা
// 	// 	{ label: "XL", stock: 0, extraPrice: 300 }, // stock:0 হলে disabled
// 	// ],

// 	features: [
// 		"	✔️ প্রিমিয়াম কোয়ালিটি ট্রান্সপারেন্ট বোতল",
// 		"✔️ কিউট Bunny & Bear ডেকোরেশন 🐰🐻",
// 		"✔️ স্টাইলিশ পার্ল ও চেইন স্ট্র্যাপ – ক্যারি করা সহজ",
// 		"✔️ লিক-প্রুফ ডিজাইন 💧",
// 		"✔️ লাইটওয়েট ও ডিউরেবল",
// 		"🎨 কালার :- গোলাপি, সাদা, সবুজ, কালো",
// 	],
// },
