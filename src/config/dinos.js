// Each dino has ONE weakness - pick wrong and they catch you!
export const DINO_CONFIG = {
  dino_trex: {
    name: 'Terry the T-Rex',
    weakness: 'hide',     // T-Rex has bad eyesight - hide!
    hint: 'He can\'t see well...',
    catchMessage: "Terry gotcha!\nTickle attack!",
    scareMessage: "Terry can't see you!\nSneaky Mataya!",
    speed: 2
  },
  dino_stego: {
    name: 'Stacy the Stegosaurus',
    weakness: 'stomp',    // Wake her up / scare her off
    hint: 'She\'s blocking the way...',
    catchMessage: "Stacy sat on the trail!\nSquish! Hehe!",
    scareMessage: "Stacy woke up and\nwaddled away!",
    speed: 1.2
  },
  dino_trice: {
    name: 'Trixie the Triceratops',
    weakness: 'dodge',    // She charges - jump over her!
    hint: 'She\'s charging fast!',
    catchMessage: "Trixie wants to\nplay tag! You're it!",
    scareMessage: "Trixie zoomed\nright past you!",
    speed: 2.5
  },
  dino_ptero: {
    name: 'Pete the Pterodactyl',
    weakness: 'stomp',    // Loud stomp scares him from above
    hint: 'He\'s swooping from above!',
    catchMessage: "Pete swooped down\nfor a silly hug!",
    scareMessage: "Pete flew away\nsuper fast!",
    speed: 3
  },
  dino_bronto: {
    name: 'Benny the Brontosaurus',
    weakness: 'hide',     // He's gentle but clumsy - hide and let him pass
    hint: 'He\'s so big and clumsy...',
    catchMessage: "Benny gave you\na gentle nuzzle!",
    scareMessage: "Benny didn't even\nnotice you! Phew!",
    speed: 1
  }
};
