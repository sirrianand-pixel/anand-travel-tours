(() => {
    const packages = [
        {
            id: 1,
            title: "Goa Beach Escape",
            destination: "Goa, India",
            description: "Relax on beautiful beaches, explore Portuguese heritage and enjoy Goa nightlife.",
            duration: "3 Days / 2 Nights",
            persons: 2,
            price: 8999,
            image: "goa.jpg",
            tag: "Popular"
        },
        {
            id: 2,
            title: "Kashmir Paradise",
            destination: "Kashmir, India",
            description: "Experience Dal Lake, snow-covered mountains, valleys and breathtaking landscapes.",
            duration: "5 Days / 4 Nights",
            persons: 2,
            price: 14999,
            image: "kashmir.jpg",
            tag: "Bestseller"
        },
        {
            id: 3,
            title: "Kerala Backwaters",
            destination: "Kerala, India",
            description: "Discover peaceful backwaters, lush greenery, beaches and traditional Kerala culture.",
            duration: "4 Days / 3 Nights",
            persons: 2,
            price: 11999,
            image: "kerala.jpg",
            tag: "Trending"
        },
        {
            id: 4,
            title: "Manali Mountain Escape",
            destination: "Manali, India",
            description: "Explore snow-capped mountains, scenic valleys and exciting Himalayan adventures.",
            duration: "5 Days / 4 Nights",
            persons: 2,
            price: 13999,
            image: "manali.jpg",
            tag: "Adventure"
        },
        {
            id: 7,
            title: "Tirupathi Pilgrimage",
            destination: "Tirupathi, India",
            description: "Visit Tirupathi and experience the region's spiritual landmarks and local culture.",
            duration: "2 Days / 2 Nights",
            persons: 2,
            price: 2999,
            image: "tirupathi.jpg",
            tag: "Popular"
        }
    ];

    const nativeFetch = window.fetch.bind(window);
    const demoNotice =
        "This is a portfolio demo. Accounts, enquiries, bookings, and payments are disabled; no form data is submitted.";

    function jsonResponse(body, status = 200) {
        return new Response(JSON.stringify(body), {
            status,
            headers: { "Content-Type": "application/json" }
        });
    }

    window.fetch = async (input, init = {}) => {
        const requestUrl = new URL(
            input instanceof Request ? input.url : input,
            window.location.href
        );

        if (requestUrl.origin !== window.location.origin || !requestUrl.pathname.startsWith("/api/")) {
            return nativeFetch(input, init);
        }

        const method = (init.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
        const packageRoute = requestUrl.pathname.match(/^\/api\/packages\/?(\d+)?\/?$/);

        if (packageRoute && method === "GET") {
            const packageId = packageRoute[1];

            if (!packageId) {
                return jsonResponse({ packages });
            }

            const packageItem = packages.find(item => item.id === Number(packageId));
            return packageItem
                ? jsonResponse({ package: packageItem })
                : jsonResponse({ success: false, message: "Package not found." }, 404);
        }

        return jsonResponse({ success: false, message: demoNotice }, 503);
    };

    document.addEventListener("DOMContentLoaded", () => {
        const banner = document.createElement("aside");
        banner.id = "portfolioDemoNotice";
        banner.setAttribute("role", "status");
        banner.textContent = demoNotice;
        banner.style.cssText = "padding:12px 20px;background:#fff3cd;color:#664d03;text-align:center;font:500 14px/1.5 system-ui,sans-serif;border-bottom:1px solid #ffecb5;";
        document.body.prepend(banner);

        document.addEventListener("submit", event => {
            event.preventDefault();
            event.stopImmediatePropagation();
            banner.textContent = demoNotice;
            banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, true);
    });
})();
