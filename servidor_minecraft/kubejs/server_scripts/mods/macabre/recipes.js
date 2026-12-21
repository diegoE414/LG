ServerEvents.recipes(e => {
  e.remove({ id: "macabre:sac_dir_rec" });
  e.remove({ id: "macabre:sac_dir_rec_2" });

  e.shaped("macabre:cracked_crystalized_blood", ["FAG", "BCD", "IEH"], {
    A: "macabre:baal_trophy",
    B: "macabre:gomoria_trophy",
    C: "macabre:valamon_trophy",
    D: "macabre:gargamaw_trophy",
    E: "macabre:morphegor_trophy",
    F: "macabre:heart",
    G: "macabre:intestines",
    H: "macabre:kidneys",
    I: "macabre:lungs"
  });

  e.shaped("macabre:abhorrent", ["FAG", "BCD", "IEH"], {
    A: "macabre:baal_trophy",
    B: "macabre:gomoria_trophy",
    C: "macabre:valamon_trophy",
    D: "macabre:gargamaw_trophy",
    E: "macabre:morphegor_trophy",
    F: "macabre:heart",
    G: "macabre:intestines",
    H: "macabre:kidneys",
    I: "macabre:lungs"
  });
});
