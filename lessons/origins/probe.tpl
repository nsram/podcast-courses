namespace origins

fn probe(a: str) -> u64 {
    let headline = a.clone()
    let fallback = "Default"
    let text = "Full story"
    let sidebar = "Links"
    let article = make_view(headline, fallback, text)
    revise(mut @INPUT@)
    @READ@
}
