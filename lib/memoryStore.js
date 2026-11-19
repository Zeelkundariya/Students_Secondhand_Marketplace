import { SEED_PRODUCTS } from "./seedData";

// In-memory fallback database for instant browser preview when MongoDB isn't running locally
let memoryProducts = SEED_PRODUCTS.map((item, idx) => ({
  ...item,
  _id: `seed-${idx + 1}`,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));

let memoryFavorites = [
  {
    _id: "fav-1",
    userEmail: "zeel@campus.edu",
    productId: memoryProducts[1],
    createdAt: new Date().toISOString(),
  },
];

let memoryEnquiries = [
  {
    _id: "enq-1",
    productId: memoryProducts[0],
    buyerName: "Rahul Sharma",
    buyerEmail: "rahul@campus.edu",
    message: "Hey Zeel, is the Casio calculator still available? Can we meet near Hostel A canteen?",
    offerPrice: 850,
    status: "Pending",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "enq-2",
    productId: memoryProducts[1],
    buyerName: "Zeel Kundariya",
    buyerEmail: "zeel@campus.edu",
    message: "Hi Rahul, are all calculus pages intact? Can we meet near the library after 4 PM?",
    offerPrice: 400,
    status: "Accepted",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export const MemoryStore = {
  getProducts: (filter = {}, sort = "newest") => {
    let list = [...memoryProducts];

    if (!filter.sellerEmail) {
      list = list.filter((p) => p.isActive !== false);
    }

    if (filter.sellerEmail) {
      list = list.filter((p) => p.sellerEmail?.toLowerCase() === filter.sellerEmail.toLowerCase());
    }

    if (filter.category && filter.category !== "All") {
      list = list.filter((p) => p.category === filter.category);
    }

    if (filter.condition && filter.condition !== "All") {
      list = list.filter((p) => p.condition === filter.condition);
    }

    if (filter.status && filter.status !== "All") {
      list = list.filter((p) => p.status === filter.status);
    }

    if (filter.minPrice) {
      list = list.filter((p) => p.price >= Number(filter.minPrice));
    }

    if (filter.maxPrice) {
      list = list.filter((p) => p.price <= Number(filter.maxPrice));
    }

    if (filter.search) {
      const q = filter.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.location?.toLowerCase().includes(q)
      );
    }

    if (sort === "lowest") {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === "highest") {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  },

  getProductById: (id) => {
    return memoryProducts.find((p) => String(p._id) === String(id));
  },

  createProduct: (data) => {
    const newProduct = {
      ...data,
      _id: `prod-${Date.now()}`,
      status: "Available",
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    memoryProducts.unshift(newProduct);
    return newProduct;
  },

  updateProduct: (id, updates) => {
    const idx = memoryProducts.findIndex((p) => String(p._id) === String(id));
    if (idx === -1) return null;
    memoryProducts[idx] = {
      ...memoryProducts[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return memoryProducts[idx];
  },

  deleteProduct: (id) => {
    const initialLen = memoryProducts.length;
    memoryProducts = memoryProducts.filter((p) => String(p._id) !== String(id));
    memoryFavorites = memoryFavorites.filter((f) => String(f.productId?._id || f.productId) !== String(id));
    memoryEnquiries = memoryEnquiries.filter((e) => String(e.productId?._id || e.productId) !== String(id));
    return memoryProducts.length < initialLen;
  },

  getFavorites: (userEmail) => {
    return memoryFavorites
      .filter((f) => f.userEmail?.toLowerCase() === userEmail?.toLowerCase())
      .map((f) => ({
        ...f,
        productId: typeof f.productId === "object" ? f.productId : memoryProducts.find((p) => String(p._id) === String(f.productId)),
      }))
      .filter((f) => f.productId);
  },

  addFavorite: (userEmail, productId) => {
    const existing = memoryFavorites.find(
      (f) => f.userEmail?.toLowerCase() === userEmail?.toLowerCase() && String(f.productId?._id || f.productId) === String(productId)
    );
    if (existing) return existing;

    const prod = memoryProducts.find((p) => String(p._id) === String(productId));
    const newFav = {
      _id: `fav-${Date.now()}`,
      userEmail: userEmail.toLowerCase(),
      productId: prod || productId,
      createdAt: new Date().toISOString(),
    };
    memoryFavorites.unshift(newFav);
    return newFav;
  },

  removeFavorite: (userEmail, idOrProductId) => {
    memoryFavorites = memoryFavorites.filter(
      (f) =>
        !(
          f.userEmail?.toLowerCase() === userEmail?.toLowerCase() &&
          (String(f._id) === String(idOrProductId) || String(f.productId?._id || f.productId) === String(idOrProductId))
        )
    );
    return true;
  },

  getEnquiries: (sellerEmail, buyerEmail) => {
    return memoryEnquiries
      .filter((e) => {
        const prod = typeof e.productId === "object" ? e.productId : memoryProducts.find((p) => String(p._id) === String(e.productId));
        if (sellerEmail && prod?.sellerEmail?.toLowerCase() !== sellerEmail.toLowerCase()) {
          return false;
        }
        if (buyerEmail && e.buyerEmail?.toLowerCase() !== buyerEmail.toLowerCase()) {
          return false;
        }
        return true;
      })
      .map((e) => ({
        ...e,
        productId: typeof e.productId === "object" ? e.productId : memoryProducts.find((p) => String(p._id) === String(e.productId)),
      }));
  },

  createEnquiry: (data) => {
    const prod = memoryProducts.find((p) => String(p._id) === String(data.productId));
    const newEnq = {
      _id: `enq-${Date.now()}`,
      ...data,
      productId: prod || data.productId,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    memoryEnquiries.unshift(newEnq);
    return newEnq;
  },

  updateEnquiryStatus: (id, status) => {
    const enq = memoryEnquiries.find((e) => String(e._id) === String(id));
    if (!enq) return null;
    enq.status = status;
    return enq;
  },
};
