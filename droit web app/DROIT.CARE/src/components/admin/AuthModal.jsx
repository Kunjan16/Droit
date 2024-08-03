/* eslint-disable react/prop-types */
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AuthModal = ({ isOpen, onRequestClose }) => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		onRequestClose({ username, password });
	};

	return (
		<Dialog open={isOpen} onOpenChange={onRequestClose}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Verify Admin</DialogTitle>
					<DialogDescription>Please contact the owner if you think this is a mistake</DialogDescription>
				</DialogHeader>
				<form onSubmit={handleSubmit}>
					<div className="space-y-4">
						<Input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="w-full" />
						<Input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="Password"
							className="w-full mb-12 py-4"
						/>
					</div>
					<DialogFooter className="mt-4">
						<Button type="submit">Login</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};

export default AuthModal;
