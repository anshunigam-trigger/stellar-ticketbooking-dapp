#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Symbol};

#[contracttype]
#[derive(Clone)]
pub struct Ticket {
    pub event: Symbol,
    pub owner: Address,
    pub seat: u32,
}

#[contract]
pub struct TicketBooking;

#[contractimpl]
impl TicketBooking {

    pub fn book_ticket(env: Env, user: Address, event: Symbol, seat: u32) {

        user.require_auth();

        let ticket = Ticket {
            event,
            owner: user.clone(),
            seat,
        };

        let key = (Symbol::new(&env, "TICKET"), user.clone());

        env.storage().instance().set(&key, &ticket);
    }

    pub fn get_ticket(env: Env, user: Address) -> Ticket {

        let key = (Symbol::new(&env, "TICKET"), user);

        env.storage().instance().get(&key).unwrap()
    }

    pub fn cancel_ticket(env: Env, user: Address) {

        user.require_auth();

        let key = (Symbol::new(&env, "TICKET"), user);

        env.storage().instance().remove(&key);
    }
}