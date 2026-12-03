import type { QueryObserverResult } from "@tanstack/react-query";
import { createContext } from "react";
import type { LoginCredentials, LoginResponse, UserDT } from "@/api";

interface AuthContextProps {
	user?: UserDT;
	isLoading: boolean;
	isAuthenticated: boolean;
	login: (credentials: LoginCredentials) => Promise<LoginResponse>;
	logout: () => Promise<{
		message: string;
	}>;
	refreshAuthStatus: () => Promise<
		QueryObserverResult<
			{
				message: string;
			},
			Error
		>
	>;
	refreshUser: () => Promise<QueryObserverResult<UserDT, Error>>;
}

const context = createContext<AuthContextProps>(null as never);

export default context;
export const Consumer = context.Consumer;
export const Provider = context.Provider;

