import ky from "ky";

export const kyClient = ky.create({
	prefixUrl: "http://localhost:9000",
	mode: "cors",
});
