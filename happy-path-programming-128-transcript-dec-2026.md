# #128 POWER IN THE BLOOD with Kit Langton

- **Video:** [#128 POWER IN THE BLOOD with Kit Langton](https://youtube.com/watch?v=BBFHAtO5sQE)
- **Show / channel:** Happy Path Programming (YouTube channel: Happy Path Programming)
- **Upload date:** December 24, 2026 (YouTube). The podcast feed lists December 25, 2026, 00:03 UTC, which is December 24, 2026, 7:03 PM ET.
- **Duration:** 1:31:11 (5,471 seconds)
- **Speakers:**
  - **Kit Langton**, guest, creator of the Blood programming language
  - **James Ward**, main host
  - **Bruce Eckel**, co-host
  - **Bill Frasure**, co-host for this episode and co-author, with Bruce Eckel and James Ward, of *Effect Oriented Programming*
- **Transcript source:** YouTube English auto-generated captions. No official transcript of episode 128 was available: the show's site and podcast feed had not yet published one, and the show's transcripts for earlier episodes are themselves automatic and have no speaker labels.
- **Speaker labels:** Assigned from speaker-change markers in the captions, voice clustering of the episode audio (speaker embeddings from the podcast audio release), and conversational cues such as introductions, questions, and references by name. Labels marked **(uncertain)** are short interjections where the speaker could not be determined reliably. **Host (uncertain)** means one of the three hosts, without a reliable identification.
- **Cleaning:** Verbal fillers (um, uh), non-speech caption tags such as [gasps], and immediate repeats of short function words were removed. Wording is otherwise as spoken. YouTube censors some profanity in its captions; those words appear as [censored].

## Opening and the Winter Tech Forum [[start 00:00:00](https://youtube.com/watch?v=BBFHAtO5sQE&t=0)]

**Bruce Eckel** [[00:00:01](https://youtube.com/watch?v=BBFHAtO5sQE&t=1)]

Welcome to Happy Path Programming. I'm Bruce Eckel.

**James Ward** [[00:00:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=4)]

I'm James Ward. Welcome to Happy Path Programming. Oh, it's a beautiful day in Crested Butte, Colorado.

**Bruce Eckel (uncertain)** [[00:00:12](https://youtube.com/watch?v=BBFHAtO5sQE&t=12)]

Super cool.

**James Ward** [[00:00:13](https://youtube.com/watch?v=BBFHAtO5sQE&t=13)]

We've got Bill, our co-author with us. Yes. And we've got the Winter Tech Forum coming up in Crested Butte.

**Bruce Eckel** [[00:00:20](https://youtube.com/watch?v=BBFHAtO5sQE&t=20)]

Yes. March 1st through 5th. Go to wintertechforum.com. And I should point out that if you're tired of conferences where you're sitting in rooms listening to people speak, this is the conference for you because it's all discussions. It's all open spaces. We have this amazing app that Bill built with the use of AI and will probably be rewritten in Blood by the time that

**Bruce Eckel (uncertain)** [[00:00:45](https://youtube.com/watch?v=BBFHAtO5sQE&t=45)]

Yeah. Next week.

**Bill Frasure (uncertain)** [[00:00:48](https://youtube.com/watch?v=BBFHAtO5sQE&t=48)]

It's already done.

**Bruce Eckel** [[00:00:49](https://youtube.com/watch?v=BBFHAtO5sQE&t=49)]

Oh well. Oh yeah, that's right. He's run out of projects. Yeah. So, if you want to come and have discussions

**James Ward (uncertain)** [[00:00:58](https://youtube.com/watch?v=BBFHAtO5sQE&t=58)]

And hack on some projects.

**Bruce Eckel** [[00:00:59](https://youtube.com/watch?v=BBFHAtO5sQE&t=59)]

Oh, and hack on projects and I imagine there will be a lot of bloodletting. Yes. Which is a good intro because

**James Ward (uncertain)** [[00:01:08](https://youtube.com/watch?v=BBFHAtO5sQE&t=68)]

You have like a pun count or something in the corner.

**Bruce Eckel** [[00:01:11](https://youtube.com/watch?v=BBFHAtO5sQE&t=71)]

Well, it's very I mean, I think one of Python's successes is that it had kind of built-in punning and you figured that out right at your marketing chops. Okay.

**James Ward (uncertain)** [[00:01:23](https://youtube.com/watch?v=BBFHAtO5sQE&t=83)]

Yeah, that's my that's my real passion is marketing.

**James Ward** [[00:01:26](https://youtube.com/watch?v=BBFHAtO5sQE&t=86)]

We before we dive too far

**Bruce Eckel** [[00:01:28](https://youtube.com/watch?v=BBFHAtO5sQE&t=88)]

Oh, yes. We need to

**James Ward** [[00:01:29](https://youtube.com/watch?v=BBFHAtO5sQE&t=89)]

We need some we needed some walk-on music to introduce our guests. So, here's our

**[Music]** [[00:01:41](https://youtube.com/watch?v=BBFHAtO5sQE&t=101)]

*[Walk-on music. The captions render the lyrics as: "wonder working out in the blood of the Lord. There is power, wondering power in the blood of the lamb."]*

**Bruce Eckel (uncertain)** [[00:02:02](https://youtube.com/watch?v=BBFHAtO5sQE&t=122)]

Incredible.

**Bruce Eckel** [[00:02:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=124)]

We Yes, we had to go back a hundred years to find something that was copyright free. [laughter]

**Kit Langton (uncertain)** [[00:02:10](https://youtube.com/watch?v=BBFHAtO5sQE&t=130)]

Learn that song. That's a good one.

## Introducing Kit Langton and Blood [[start 00:02:12](https://youtube.com/watch?v=BBFHAtO5sQE&t=132)]

**Bruce Eckel (uncertain)** [[00:02:12](https://youtube.com/watch?v=BBFHAtO5sQE&t=132)]

Okay,

**James Ward** [[00:02:12](https://youtube.com/watch?v=BBFHAtO5sQE&t=132)]

So today we have with us Kit Langton and wow, it's been an amazing two days because you just released a new programming language called Blood. So we're going to dive into that. We've spent quite a bit of time as you have you know been sleepless over the last few days. We also have because we're just super excited about Blood. I'm going to say something right away. I have been wondering whether we have been living in a simulated reality

**Bruce Eckel** [[00:02:44](https://youtube.com/watch?v=BBFHAtO5sQE&t=164)]

And but you know there's no real evidence. Last night when we were looking at this I'm thinking maybe this is the evidence. Yeah. Yeah. Yeah, cuz you just blew I mean every all of these things that I've spent my life going, "Okay, you know, you can't have everything." And you just go, "No, I want everything."

**Kit Langton** [[00:03:07](https://youtube.com/watch?v=BBFHAtO5sQE&t=187)]

And that was that was the sticky note on the on the on the wall behind me was Yeah. The If you see a fork in the road, take it. Like, yeah, give me it all.

**Bruce Eckel** [[00:03:16](https://youtube.com/watch?v=BBFHAtO5sQE&t=196)]

It's improbable. This language is so improbable that it makes me doubt reality.

## Why Kit created a programming language [[start 00:03:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=204)]

**James Ward** [[00:03:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=204)]

Why did you create a programming language?

**Kit Langton** [[00:03:27](https://youtube.com/watch?v=BBFHAtO5sQE&t=207)]

Well, probably a lot of reasons. I've always wanted to. You know, as a as you're aware, I've been a programming language fanatic for a long time and sort of tried to find the most cryptic and unhirable career ending options that I could for a while. You know, Scala and Haskell and PureScript and Elm and Elixir and really anything anything that didn't have commercial value. And I mean I would have loved to make a programming language earlier. It's just that back in the day that kind of took a little bit of time and I really liked Scala. So I was happy with Scala and I didn't really want to spend you know 10 years of my life making something like I didn't know exactly what could be too different. Obviously I like effect systems. So that was kind of my like working on Effect was sort of my way of doing like that it's almost like a language in a language and so that was sort of my way of working on a programming language in a more timeefficient way working on that DSL and especially with like Scala metaprogramming and all that kind of gave me a little bit of taste of it in a way everything's a compiler at the end of the day just transforming a higher level representation into a lower one for some purpose and just over and over and then back up. So, yeah. Oh, that didn't really answer your question, though. So, I mean I love I love languages and then I realized I it's kind of dawned on me a few months ago that it was actually possible to do as one person, [laughter] which is a crazy thing.

**James Ward (uncertain)** [[00:05:00](https://youtube.com/watch?v=BBFHAtO5sQE&t=300)]

Form of agents

**Kit Langton** [[00:05:02](https://youtube.com/watch?v=BBFHAtO5sQE&t=302)]

And as one person with many many DeepSeeks in my possession. Over 55 DeepSeeks were deployed in this project. No. I should get some stats on just how many sessions and how many prompts and how many tokens were burned.

**James Ward** [[00:05:17](https://youtube.com/watch?v=BBFHAtO5sQE&t=317)]

Total token panel would be amazing.

**Bruce Eckel (uncertain)** [[00:05:19](https://youtube.com/watch?v=BBFHAtO5sQE&t=319)]

Yeah. Mhm.

**Bruce Eckel** [[00:05:22](https://youtube.com/watch?v=BBFHAtO5sQE&t=322)]

How much of the design was you decisions and how much were you saying, hey, what's the best way to do this?

**Kit Langton** [[00:05:33](https://youtube.com/watch?v=BBFHAtO5sQE&t=333)]

Yeah. I was just like, make a good language 10 times better. I just kept saying 10 times better over and over again. [laughter] Yes. I'd like to think that I'm I'm fairly adept at steering the hordes of the of these things. I mean, I've been using them to the maximum possibility from the very beginning. So I it's kind of just like programming in a way. Like when I first when you first learned how to program, you open up a text file, it's just a wall of text. You see it as random text. You don't you don't see any patterns in it. You slowly build a mental model of the of the CPU of memory of how the program will be executed. And slowly over time you sort of superimpose an image. When you see a text file with syntax, you don't see the raw text anymore. You don't think of it as a text file. You think of it as you know blocks and nested scopes and parameters and etc etc types and you get sort of a tactile feeling for it and what's possible and you sort of you know it's psychological it's chunking it's all that it's all that [censored] And so I sort of took the same approach with using the robots like it's just their capabilities. They're they're a tool like anything else for now. And they're cap it's just a tool that's rapidly evolving. You pick up the hammer and then three seconds later the hammer has sort of grown into your wrist and is sort of you know puncturing your veins and throbbing in some sort of Cronenbergian fashion. And so you have to adapt and just keep using it and keep trying it and trying to trying to break it over and over again. So I sort of approach the swarm as I have all my life approached video games, which is to like never leave the starting area and just to kill every NPC and try to break the game in every possible way until you learn like what the actual system is. And that then once you see it for being a system, you get bored of it. Except this keeps changing. So it's exciting. So I definitely am I'm sort of tang tangenting off here but I knew it was possible to write a programming language so I started to how much did I design myself? Oh and oh and to answer your previous question I was running into real bottlenecks with Rust at the time. I wanted the fastest code. Rust was the answer there. Apparently people seem to think it was the end all be all of programming languages. Either that or assembly code here into the future. But I didn't see it that way as a fan of composition and as a fan of other things. So yeah, I decided to write my own programming language and at that point yes there were some key design decisions. I experimented a lot. I played with it a lot. The language went back and forth a lot. The I wanted to be I wanted I like these days I think in terms of properties like what properties are desirable and then see okay like burn the candle at both ends. Then is it then what are the first principles? What what is computationally possible? What can what can compilers do? What can LLVM do? Maybe something beyond LLVM etc. And so I did want an effect system as we're all fans of effect systems because of testing. A lot of people on the timeline are talking about like formal proofs and verifiability. I don't know about that. They're kind of slow. They're sort of verbose. Obviously code is getting cheaper but still

**Kit Langton (uncertain)** [[00:08:37](https://youtube.com/watch?v=BBFHAtO5sQE&t=517)]

Completeness theorem there's only so many things you can test. I mean you can formally verify.

**Kit Langton** [[00:08:48](https://youtube.com/watch?v=BBFHAtO5sQE&t=528)]

Sure. And also if you have a bug in the in the in your proof now you've now you formally enforce that your language is also going to be buggy. It's guaranteed to have the bug that you specified which apparently yeah happens. Yeah, I mean I've had exposure to formal proofs and this stuff for years being in Haskell and it just never seemed I think my experience with FP and Haskell and sort of the weird rabbit holes you can get into and the fact that nobody really ever shipped anything interesting in those languages unfortunately besides the language which is endlessly fascinating. Like I think their most successful Haskell project is like an astrology website [laughter] co-star or what have you which I almost worked at. I was like, I really want to write Haskell, but anyway, [laughter] this doesn't make any sense. Why Why do I need to formally verify something that's poppycock? Anyway, [laughter]

## Affine and linear types, and design goals [[start 00:09:40](https://youtube.com/watch?v=BBFHAtO5sQE&t=580)]

**James Ward** [[00:09:40](https://youtube.com/watch?v=BBFHAtO5sQE&t=580)]

So as a as a question to dive further into this,

**Kit Langton (uncertain)** [[00:09:44](https://youtube.com/watch?v=BBFHAtO5sQE&t=584)]

Yeah,

**James Ward** [[00:09:45](https://youtube.com/watch?v=BBFHAtO5sQE&t=585)]

Blood uses both affine types and linear types. Was that something that the AI came up with like oh this will get you to where you need where you want to be or was that a thought that you had that then you gave as a design to you know then to be implemented?

**Kit Langton** [[00:10:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=604)]

Well, yeah. I mean, I want So, I wanted the I wanted the property of I wanted the feeling of being able to have res, you know, the more type safety, the better. Obvious hopefully zero cost type safety and leaking resources, no no good. So, obviously, Effect and ZIO had their scopes, Etc. Unfortunately, That to implement that would be a little expensive. You need some heap-allocated bag of finalizers that you would need to sort of store off and then run later. So linear types seem to be the best trade-off there. For now I mean I'm also open to we can talk about so much but like at a higher level I'm open to changing anything about the language at any point. Like I feel like like the real thing that made me want to make this language is realizing that the constraint space, the possible solution space of languages has has expanded dramatically and the constraints have have have sort of sloed off in a very dramatic fashion very very rapidly.

**James Ward** [[00:11:11](https://youtube.com/watch?v=BBFHAtO5sQE&t=671)]

Yeah. But you had you had in mind a goal, things that you wanted to achieve with the language and some of the things that fell out of the current design like linear types was really just like okay this is helping me get to this goal and it I it seems like there's you know other pieces to that are expressed you know in what the language currently is but you can kind of see the principles behind it that you were aiming for. And so was your process then iterating on what your principles were and then iterating, you know, maybe in various different loops and configurations, but then iterating to how you get to achieving that.

**Kit Langton** [[00:11:56](https://youtube.com/watch?v=BBFHAtO5sQE&t=716)]

Yeah. Yes. So yeah, I never wanted to lock in on any particular implementation in case there's a better one. Basically the way I it's sort of a mundane superpower that we have today but it is nonetheless a superpower compared to every other time in history compared to every other programming language author throughout history. No you know great [censored] couldn't ask 100 DeepSeeks to research all relevant literature for every single aspect of the programming language. Right? He had experience and he's very smart and he had a team of very smart people. But still there's only so many hours in the day. You can't hyperoptimize every single function in your damn compiler. But today you kind of can. So yeah, it sort of it sort of mystifies me that people think that like Rust is the end or it can't get any faster. I think Rust's downfall actually, if I'm going to can get some be a little dramatic here, will just be u the fact that they are they're tethered to the old way of thinking in a very dramatic way. They'll have to like break some fundamental rules about their language such as backwards compatibility. Like all these other languages, they're basically doomed if they don't adapt more quickly. Because they can only make so many commits to their core compiler. I don't know what how many commits a day go into Rust, but probably a few orders of magnitude smaller, fewer than than than Blood at this point. And I don't really see any reason to slow it down with Blood. Perhaps only speed it up, which sounds psychotic and possibly is, but I want to experiment with this. I see that it's if it does work, it will work very well. Or it'll explode tremendously.

## Lifetimes, Rust, and the Unison idea [[start 00:13:37](https://youtube.com/watch?v=BBFHAtO5sQE&t=817)]

**Bruce Eckel** [[00:13:37](https://youtube.com/watch?v=BBFHAtO5sQE&t=817)]

Did you start I mean did you originally write it in Rust and then eventually Okay. And then at what point did you Well, okay, that's not that interesting. What like you looked at Rust's lifetime stuff and you have lifetime stuff but you don't have all of the baggage. How did you just make that go away?

**Kit Langton** [[00:14:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=844)]

So, so yes. So, the last two months have been almost endlessly the way I'm working is basic almost 24/7 to thank bless my wife and for tolerating this and supporting this a thousand%. And fueling this and making sure I didn't die in this during this process was to

**Bruce Eckel (uncertain)** [[00:14:27](https://youtube.com/watch?v=BBFHAtO5sQE&t=867)]

Or eating basically

**Kit Langton** [[00:14:28](https://youtube.com/watch?v=BBFHAtO5sQE&t=868)]

All day every day spend my time going through decisions investigating different design decisions in the language prioritizing it based on what seemed the most important leaving certain aspects to be a little messier a little rougher and really when you build a project of this slide this size I don't know if you want to call vibe coding sort of everything is vibe coded by some measure today. It is you have to accept a certain amount of slop. Slop is part of the gardening process. It's weeds that grow and where you're tending your attention will sort of refine and everywhere you're not looking will metastasize and sort of carbuncle and writhe away from you especially at the beginning when when things are more tenuous and you has to pay a lot of attention because it does tend to extrapolate patterns. So if you make one mistake you're going to get that mistake duplicated triplicated across every aspect of your of your codebase when you're not looking. So it's just like infinite passes over everything everything everything trying to focus on what was the most important. So for instance about which which feature were you asking about just there? I think there was a specific

**Bruce Eckel** [[00:15:39](https://youtube.com/watch?v=BBFHAtO5sQE&t=939)]

The lifetimes you know

**Kit Langton** [[00:15:42](https://youtube.com/watch?v=BBFHAtO5sQE&t=942)]

Yes so I wanted a fast language I wanted effect systems I wanted so the original sort of goal was to have something like so I was writing this compiler in Rust. I was writing other projects in Rust too and it just felt a little brittle. It felt a little slow. The bottleneck seemed to be CI and testing and compilation. It just felt it just felt bad. And it's weird iterating with robots because you're not there typing the code. You're not waiting. You didn't type compile and you're not waiting. So, you're not really sure. It's difficult to decouple the agentic thinking loop from the actual tool calls that are being made. So you don't really know. It's just it is in that in that sense very much about vibes and just about the experience of working with this mysterious machine that's a fusion of the tokens and the tools the deterministic and the sarcastic working together in some crazy way but I got the sense that something was off there and I thought of Unison first that was put in the primary motivation I realized that yes because humans are not writing the code or reading the code to the degree at least certainly that they were a year ago possibly not at all there's a wide spectrum a wide continuum depending. But if you are leaning into these tools in a in sort of a dramatic fashion then then you can you can your strangeness budget the language strangeness budget has been dramatically increased like orders of magnitude greater than it ever was before. So you can make some more interesting decisions that other languages couldn't. And so the first thing that came to mind was, "Oh, Unison, what a beautiful language that unfortunately didn't get adopted very much because it was sort of at the it was a little early. It was it was too futuristic. They really exceeded the strangeness budget of most most teams. You know, the Haskell syntax plus this code first, you know, content-addressed storage SQLite as a source of truth." But that seemed like a really cool idea, especially because you could have like ideally perfect caching of tests and everything. So that was kind of the first idea. Perfect caching of compilation outputs. The unit of work would be the definition not the crate or the package and you can do all sorts of crazy things. So that seemed promising. Ultimately that actually kind of rolled back a little bit in the final build of the language. I still want to explore that more f further but it turned out that the file first approach was okay for now and fast enough. But that's one of my plans is to get back there and explore that more.

## Feedback loops, agents, and constraints [[start 00:18:02](https://youtube.com/watch?v=BBFHAtO5sQE&t=1082)]

**James Ward** [[00:18:02](https://youtube.com/watch?v=BBFHAtO5sQE&t=1082)]

So lifetime of your ultimate goal design principle that you're driving towards was incremental compile speed, feedback, quick feedback loops with the agent, you know, quick checkers. It was all around like like how do I enable my agent to move faster when it's working with this language and also

**Bruce Eckel (uncertain)** [[00:18:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=1104)]

Yeah, go ahead.

**Kit Langton** [[00:18:25](https://youtube.com/watch?v=BBFHAtO5sQE&t=1105)]

Well, yeah, I mean really I don't give a I don't give a [censored] about the agents at all. I don't care if they have a good time. I don't like care if they like the language or hate the language. I care how does it feel for me as the human being piloting this sort of yes mixed machine. How how does that feel? So I wanted faster feedback loops. I wanted faster iteration. [censored] The agents. Me human human human. And so I but generally at this point people have a lot of theories about what's good for agents. I'm trying to like what my heuristic which has mostly worked I think for myself is just to treat them like best practices for humans is also good for the robots. We have a limited context window. They have a limited context window. We're intelligent. They're intelligent.

**Bruce Eckel** [[00:19:09](https://youtube.com/watch?v=BBFHAtO5sQE&t=1149)]

It kind of works. There's obviously some different like it can move much faster and in parallel and all that. So you have those. Thing is in our experience just from last night, it seems like whatever you did made it so that the agents are much more efficient in generating I mean like Bill the

**Bill Frasure** [[00:19:32](https://youtube.com/watch?v=BBFHAtO5sQE&t=1172)]

Yeah. So, one thing I've I've wanted to believe for a while is like all the things that I loved about certain programming languages because they were powerful, they gave you certain safety and guarantees that those would continue to serve us well as agents are writing more of the code. And that seems to be borne out by this language and what you've done and what we've been able to build with it already and what we've seen exploding from the community already I think just really bolsters that because there's not decades of Blood programs that these models have been trained on like they are having to start basically from scratch with the Blood skill and they are able to very quickly be off and running and writing serious programs and it seems like they are leveraging all those human niceties maybe just amplify it even more to facilitate the building and iterating. This goes back actually to Unison because I think it was Rúnar who did the talk on constraints liberate.

**James Ward** [[00:20:49](https://youtube.com/watch?v=BBFHAtO5sQE&t=1249)]

And I think that we as functional programmers were like yes these constraints do liberate me and I can move faster because I've got good guard rails and it turns out the agents are also helped by having those good constraints in the type system and the compiler and you know those sorts of things. Is that consistent with the work how you think about this?

**Kit Langton** [[00:21:09](https://youtube.com/watch?v=BBFHAtO5sQE&t=1269)]

I mean, yes. I mean, yeah. Constraints, liberate, liberties, constraint is like one of the best talks ever. It's up there with, you know, Parse, Don't Validate and yeah, it's and simple made easy, obviously. Like, yeah, those are the tattoos I have on my on my on my back. That's my trans fam. Rúnar, Lexi, and Hickey. But anyway, Yeah. Yeah. I mean it turns out that works out pretty pretty well. There are definitely some decisions I made in the language to make it more amendable to agents once I mean I do have evals. I've been getting we've been doing eval at OpenCode and so we have our own little eval framework called Crucible because everything has to sound kind of cool and metal. We got on a spooky kick. So it's we're having a good time with that. So you have evals and then try to think about okay what is what is good for the agents. There are definitely certain things that we can change if it's not written by humans. I liked from Scala and I'm sure you guys like as well was expressivity whatever whatever that word even really means but the shapability of the syntax you can make write code that felt very fluent and readable like almost like a almost like a sentence. It was spelled like pseudo code agents I don't think they really care as much. I think it's actually better to have one way of doing things so that due to that metastasization thing, I just want sort of one pattern that works everywhere. So I'd prefer having a normalized DSL rather than a maximally expressive one for them. Though I do am also a fan of giving them DSLs and abstractions and sort of layered hierarchical composable DSLs. Because I think just you know hierarchy is a is a is a phenomenon of nature. It's a way of sort of collapsing complexity into making it manageable. And even if you have you know even if the token window is 10 hundred times larger than it is today they still have to deal with combinatorial explosion of complexity. So I think they'll need composition and hierarch hierarch hierarchization if nature needs it. Probably agents do until they make the you know the next level of computing the postquantum world and all that stuff. But yeah one one more thing about about that like as I mentioned I have been using these things from the very beginning back when it was just autocomplete Codex v2 and in and I put it in IntelliJ and from the very beginning they're really they were really good surprise I was doing complicated Scala metaprogramming stuff having these many you know septuple functor functions and it was it was it was a it was able to create the octuple functor version it was able to extrapolate like it could only it could only read up it could only take the context window that was above you and output beneath it to some degree. You hit tab, whatever. And it was surprisingly good from GPT-3 Codex at generating logic and code. It seemed like, oh, it's really amenable to logic. It couldn't write poetry. It couldn't really write convincing stories, but it damn was it good at PL and logic. So, I had some I had some faith in that and from the very beginning just testing it, trying to break it, trying to see where its limits were. So I see these sort of softest the sophistry on the internet where people are just like oh a new language could never work because it's not in the weights like well no it's really good at extrapolating my DSLs that it didn't know about and also it's not like I'm making up new ideas from scratch it's sort of it's it is going to be a remix a combination of other ideas that are in the weights and then if you have just like a skill file that I made that I used with different evals and different models of different intelligences with different green field and brownfield projects and seeing how they do and how token efficient they are and sort of hill climb that to some degree. But you can't just do that. You also have to use some amount of logic and maybe you'll be wrong, maybe you won't be some amount of trust in your own human intuition. So some blend of those. It seems to have worked out pretty well. And it seems to be more token efficient in my in my evals at least than than Rust for various reasons. I mean, I have I have theories. It's I'd love to dive into more of each of these aspects and understand my own programming language. But yes, when you write a million and a half lines of code or vastly more than that if you count all the churn, the addition and deletion, like you can only have you have to treat it somewhat like an alien artifact or like we're all Terence Taos now and we're just been dumped all these proofs and we have to be like okay it seems to work but I'd love to get back and figure out how the [censored] it's working. [laughter]

## Composability and zero-cost effects [[start 00:25:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=1524)]

**Kit Langton (uncertain)** [[00:25:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=1524)]

Yeah.

**Bruce Eckel** [[00:25:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=1524)]

Can you reiterate you came across a the composability question. Somebody was arguing that oh this isn't as composable or something. What's the is

**James Ward** [[00:25:35](https://youtube.com/watch?v=BBFHAtO5sQE&t=1535)]

Just as a side note the banter on Twitter has been epic around Blood just in all directions you know like like it's of course there's the critics out there and then there's like us like fanboys and there's just all of it. So it's fun to watch on Twitter just everything that's

**Kit Langton** [[00:25:52](https://youtube.com/watch?v=BBFHAtO5sQE&t=1552)]

It's the craziest [censored] thing that's ever happened when yeah twin Tim Sweeney responded to my blog post the other day and that like that blew my mind off. I mean yeah partly because of twins partly because like oh my god this is actually real like I'm just in my room the whole time just typing. So it's just it's such a weird fake maybe it is a simulation for me maybe I think I died in January. I got hit by a delivery bike in Hoboken.

**James Ward** [[00:26:18](https://youtube.com/watch?v=BBFHAtO5sQE&t=1578)]

So, one of the critiques that I that I would love to discuss with you was I think it was from Flavio, Kyo, and he he'd said, you know, he'd hoped that Blood would have more of more of a Kyo-like effect system. Michael Arnaldi had said that one of the limitations of the way that you have to do the lifetimes and effects limits the composability of the effects, something along those lines. And I didn't totally understand all that, but I'm curious. I'm sure you saw some of that.

**Kit Langton** [[00:26:49](https://youtube.com/watch?v=BBFHAtO5sQE&t=1609)]

Yeah. There I mean there defin I mean to some degree yes like to some degree. So what we have in Blood is zero-cost effects an effect system like there's not a dictionary definition for that exactly. There's some history to it and so that can be like delimited continuations and you sort of manage the call stack yourself and you pass around higher order functions and store them off. That all was not terribly like there is some trade-off here and that all wasn't terribly amenable to being as fast a language as humanly possible and I really wanted that just seemed fun if nothing else I wanted to find some place I guess is the term the some somewhere on the Pareto frontier or what have you that maximized both of these and I think there is a little bit of a pole attention between the two poles but I found in practice I was surprised like there are some limitations to this language and you might be surprised as to what they are. You might not realize originally like clearly Twitter hasn't noticed even some of the limitations to the language because they're just like agent do this and the agent figures it out. So I at this point you cannot store mutable closures and structs but that doesn't seem to matter. You can just design your programs a little differently, possibly even better in like over the UI library is sort of an Elm architecture, But it's also data oriented design and very flat and faster than any other library that I found. Faster than the Rust Rune library I found. And the programs are, I'm sure you found, almost impossibly small. Like confusingly, I still don't understand how small they I do understand a little bit how how small they are. I can I can explain some of how I understand the inner workings of the language. At least certain components that influence these these properties.

**James Ward** [[00:28:33](https://youtube.com/watch?v=BBFHAtO5sQE&t=1713)]

We love your video, your launch video, and the that program for is it the game game boy or whatever.

**Kit Langton** [[00:28:40](https://youtube.com/watch?v=BBFHAtO5sQE&t=1720)]

The game boy is smaller than its icon. Yeah. Yeah. I was I was like, should I keep this Game Boy Advance? It's so stupid. Why do I have a Game Boy Advance simulator? But it's like it's following the icon. That's so funny. I mean, icons are big, right, for iOS or for the Mac. But still,

**James Ward** [[00:28:52](https://youtube.com/watch?v=BBFHAtO5sQE&t=1732)]

I saw someone Blood working on one of like a micro Pi super small computer. It's just like amazing.

**Kit Langton** [[00:29:02](https://youtube.com/watch?v=BBFHAtO5sQE&t=1742)]

It's so It's so crazy. I opened my timeline and it's just Blood from top to bottom. And like one other post about like, you know, Opus 5.6 made a reality simulator. I'm like, cool. And then it was just more more Blood. [laughter] But yeah, it has effects in and how I like them. Like what I always liked about effects was well the properties of them is that you can test your code easily. So you can have you can go down this whole formal proof route or you can swap your live services for test implementations at compile time now actually which is a cool thing. In Effect in ZIO no it was this language within a language it wasn't integrated. So one of the visions for Blood is sort of this vertically integrated language where if we have a feature that a property that we want we can bake it into the language to make it as zero cost as possible. And in this case at compile time it knows the hard-coded services that you've determined that you wish to use and it copies all the inner it makes a copy of all the inner functions. And it's even better than that like one of the reasons why it's so small one of the many reasons the binaries is because you tend to provide your concrete implementations at the entry point of your application. So unlike Rust which has opaque crate boundaries and generics and you have to propagate these generics down. That's how you would do anything like this in Rust and it would sort of pollute every type signature with generics. It then has to monomorphize each of those those nodes. And I'm sure it does some clever things to try to minimize waste and copies but it creates a lot of code and through monomorphization but we can just monomorphize exactly once your whole your whole your whole program. It makes it makes it a lot flatter.

**Bruce Eckel** [[00:30:39](https://youtube.com/watch?v=BBFHAtO5sQE&t=1839)]

So let me ask you're talking about effects now. First of all, I wanted to say I really like your syntax for annotating effects. It's so clear. But so most effect systems use handlers and continuations and it's sounding to me like you're just hardwiring the swapping of the effects in at compile.

**Kit Langton** [[00:31:07](https://youtube.com/watch?v=BBFHAtO5sQE&t=1867)]

Yeah, it's just a way of picking an implementation, but instead of Yeah, instead of passing down this struct of functions at compile time, it knows, okay, here there's a function that takes a clock. And to use the example from from the video and if you call it in production and you provide the live clock, well the compiler can go down into that into every call that required the clock and instead of passing down a struct, it'll just go to that exact call. It knows that you've called the clock service. It knows what the definition of the live clock service is. It knows what that, you know, that native code should be. And that's it's going to generate machine code that's identical to as if you just inlined it basically in the actual implementation. So it's truly it's truly zero cost, but you get all the other benefits of effect systems that I cherish the most. So it's like functionally an effect system even though yes, it is a little different. And I'm sure there's certain things you have you can't do or you can do a little differently, but so far we've built a shitload of programs and it doesn't seem to stop it for any practical purpose from being writable. And it is much faster and more yeah much much faster, much smaller and much more memory efficient. So,

## Binary size, performance, and real applications [[start 00:32:22](https://youtube.com/watch?v=BBFHAtO5sQE&t=1942)]

**James Ward** [[00:32:22](https://youtube.com/watch?v=BBFHAtO5sQE&t=1942)]

Real quick on the memory efficiency performance. We talked about like the compile time performance, the feedback loop kind of performance and that being a design goal. Was the binary size, runtime performance, memory usage, were those design goals or did that almost like accidentally happen?

**Kit Langton** [[00:32:41](https://youtube.com/watch?v=BBFHAtO5sQE&t=1961)]

The binary size thing just accidentally happened which is crazy. That's why I like literally thought something was wrong. I was like, and as of I tweeted about this, but like half of my prompts have been, No, this can't be right. Clearly something's wrong here. Like, what? You're you're delusional. Do an adversarial review. Explain this to me. Show me. Like, no, something must be wrong. Like, what are they doing in car? Why is Why is it different? What the what's happening? This I'm I'm I'm psychotic. And when it was just me, I like until I released the language, until I showed my team, I guess I thought I was maybe just going crazy and they would all figure out all these issues. But then the team sort of got addicted to it and we were writing all these this thing these code these programs and when you write a UI app I think that was a good test because it's like well the app works it's not a benchmark it like my benchmark is me using it I'm I'm using it it's very fast the binary is what it is unless there's a problem with my operating system where it's like lying or doing some kind of you know just like it fills in the test with like return true it's like filled in like the part of the code that reports the binary size to like return 10 or something. Unless it's some that kind of fakery yeah it seems to be real. So that was not an explicit goal. Obviously I wanted it to be as fast and small and memory efficient as possible but I wasn't necessarily trying to optimize for that. Kind of just fell out of the a few other design decisions which is kind of crazy and limitations like I was able to make limitations constrictions upon the syntax upon the language features trying to find once again that Pareto frontier knowing that I could drop a little bit of expressivity and optionality for the users like most most languages one of the big opportunities here for a programming language in this time is other languages it's sort of it's sort of a Conway's law to some degree Programming languages are built by teams. They're hard projects that take a really long time. The programming language engineers are not the app engineers generally. They're programming language nerds who've been doing it their whole life. That's it takes a lot of time to write a compiler. So that's really all they're doing. There are a few exceptions. But so there tends to be some tension between the library authors and the programming language authors. We felt that in Scala a little bit, right?

**James Ward** [[00:34:44](https://youtube.com/watch?v=BBFHAtO5sQE&t=2084)]

Scala felt like a language that was designed for building compilers in some ways.

**Kit Langton** [[00:34:49](https://youtube.com/watch?v=BBFHAtO5sQE&t=2089)]

Yes. Ex. Exactly. And I mean this language to some degree was that because I realized I had to bootstrap the language pretty early and self-host it pretty early. But I was also able to in parallel the whole time try to implement as many different apps as possible in it like CLI tools databases like there's a Blood SQLite there's Blood ripgrep there's just like there's there's there's Blood apps and then there's there's we have a version of Slack that's all Blood that's sort of a pixel perfect replica there's a Blood OpenCode there's Blood OpenCode 2 TUI there's Blood OpenCode server just like literally tried to pressure test the API to make sure it wasn't hyper optimized or like didn't didn't fit didn't get overfit to any one particular use case. You could never do that in the past. And so I was able to sort of try to cut features from the language and then realize, oh well, the apps all still work and the code isn't a mess and okay, you have to write code this way instead of that way, but this way is actually allows the language to be more efficient and faster and the agents are still fine at writing it. So, and there's just one pattern now that's even better. It's like it's like sort of that the go. I don't even want the I don't even like Go, but the stupid simplicity you have to do everything in one way. As long as that way is really good and I don't have to write it myself

**Bruce Eckel** [[00:35:59](https://youtube.com/watch?v=BBFHAtO5sQE&t=2159)]

And you have a feedback loop with real real uses of it. Yeah, this has been one of my arguments is that we have so many languages which with features that are designed really for humans and when you're when you've got AI generated code, it doesn't necessarily need those features. But you have balanced it. I mean like what the code that we were reading last night was readable and understandable and so it hasn't gone off into only AI can understand this. It's still

**Kit Langton** [[00:36:40](https://youtube.com/watch?v=BBFHAtO5sQE&t=2200)]

I considered that I mean I did consider like okay I did run some evals. I'm like well technically you can all the function names can just be identifiers right? They could be no that didn't work on the evals at all. Oh, no, no, no. For various reasons. And one might imagine, right? The agent if you treat it like another intelligence to some degree something like a human mind, even though it's very different. That would be that's nonsense, right? It wouldn't it has no semantic understanding. It's just like it sees hash 37. And even if you like insert some aliases, some map at the top, it's maybe one day that'll be how we write them. And I'm happy to evolve the language and what the humans will read will just be a projection of the codebase. Like that is the idea of the Unison store thing. Like not only can you look at it in this rustyish syntax, but also a lisp, look at it like Ruby as long as it, you know, there's an isomorphism between the a and the syntax. I don't care. So I'm open to all that. I'm just trying to f like clearly that's not maybe in a couple months. I don't want to add too much code. I want to remain flexible and keep the language as small as it can possibly be so I could just iterate on it. Once there I'm happy to expand

## Standard libraries, lawfulness, and abstraction [[start 00:37:42](https://youtube.com/watch?v=BBFHAtO5sQE&t=2262)]

**James Ward** [[00:37:42](https://youtube.com/watch?v=BBFHAtO5sQE&t=2262)]

That's hard to find which is on one side there's we had the a guy who created an a an agent language called Aver on the podcast and he was saying how the standard library has like almost nothing in it because you just provide some very basic primitives and the agent can come up with everything like as an example you only have flat map and there's no like higher order functors on top of flat map you know just like like yeah of course the agent can take flat map can do, you know, whatever it needs to and create all the other things. And the other side of the spectrum is like ZIO that has, you know, hundreds of functors that were really nice for humans to use. Especially like, you know, you're in your IDE and your code complete and it's like, oh, I'm so glad that I don't have to, you know, drop down to flatMap for this. I can just use this higher level thing. And so there's like there's a spectrum. And at least what it feels like to me is that you found the right the right balance in that spectrum.

**Kit Langton** [[00:38:38](https://youtube.com/watch?v=BBFHAtO5sQE&t=2318)]

Well, I think my taste has always been both of I mean it's more in the ZIO side of things even even for the robots. Just still using the heuristic of like what I would like mostly goes for the robots too. I think I think it is possible to just give them like you know give the robot like a sharpened stick and put them in a warehouse with a bunch of you know rare earth minerals and be like okay build me a car and it'll be like [censored] okay I guess. But if you put a robot in a factory with all the you know modern factory with all the tools and you can even throw in a sharpened stick it'll probably be much more efficient at building the car. Even if it could theoretically from first principles engineer the factory but that'll take a lot of time. So I always like composable stacked DSLs where you sort of had a core simple orthogonal set of fundamental operations and you built you build a series of layers on top of that are each decompose desugar into the lower level. So you know for the common case you get one really happy high-level method. But if that doesn't work out for you go down a layer and if that breaks you go down a layer. That's that's kind of what the beauty of Haskell has always been to me. From the very beginning when I first I started in Ruby on Rails, right? And I just kept running into this mysterious pain and wall which I identified eventually is like oh I'm just learning a bunch of arbitrary APIs. Each library is an arbitrary API that doesn't it's magical. It's really fun to you can be very productive because it is this high level thing but it desugars into nothing. It just it falls apart. It just dissolves in your hands. I wanted something that sort of at each layer dissolved into something more fundamental and composable and lawful. Yeah. Oh one other thought about like the lawful part is actually oh sorry

**James Ward** [[00:40:16](https://youtube.com/watch?v=BBFHAtO5sQE&t=2416)]

That lawful part is actually worth dwelling on because I think you know coming from functional programming we have ideas around how good abstractions work and type systems and effect systems have helped us to learn what good abstractions are. But to make those that actually work it does need to be lawful. Like there needs to be things that you can expect when you peel back or add a layer on top. And so I know in Blood there's there's effects is one of the ways that you do that you know separating side-effecting things from pure things. Are there other parts of the lawfulness to that? Like you didn't go as far as like like monoids and you know semigroups and you know like representing everything in a in that way but what are the other lawful pieces that you put in?

**Kit Langton** [[00:41:08](https://youtube.com/watch?v=BBFHAtO5sQE&t=2468)]

Yeah. Yeah. I think I think from my exposure to my long stint in Haskell and Scullland I always found those abstractions to be people tend to fetishize them I think for lots of reasons. You know, it sort of became intellectual masturbation or people, you know, It was a way of signifying your intellect to be able to speak in these things. What was especially funny is that I really liked John De Goes. He had a good talk on sort of re-implementing the core functors the core calculus of Scala and we sort of we sort of did it a little bit in that what was it called? Neotype. No, no, not neotype. We did a version of this the prelude in ZIO

**Host (uncertain)** [[00:41:53](https://youtube.com/watch?v=BBFHAtO5sQE&t=2513)]

ZIO Prelude maybe it was called probably the prelude in ZIO Z prelude that makes sense

**Kit Langton** [[00:41:59](https://youtube.com/watch?v=BBFHAtO5sQE&t=2519)]

Whereas it was a different functor hierarchy than than than Haskell and you sort of look at the Haskell hierarchy and it was just it was totally arbitrary right like applicative functors that's not from category theory monads being built on the certain primitives that they were like if you even if you just look at them like you look at the names flat map that's two ideas map is functor flatten. That's the thing that's novel about monad. But instead of just having it be a trait that has flatten that takes an a of a and yes, an m of m of a's and turns them into an m of a you have this [censored] arbitrary ad mixture of functor and monad in the flatMap signature which just muddies the whole thing. But then people would sort of cargo cult this thing. So people would use this language and just just be in the most sort of rude and weirdest terms so believe in this terminology because they formed their identity around it, right? They sort of seeped their identity seeped into this language and vice versa. They line us something that they didn't really even understand, right? So they knew they liked monad transformer stacks, but it's just like this is like functionally equivalent to algebraic effects and algebraic effects are way better. And more composable. I just like the properties of and then algebraic effects are sort of equivalent to what we did in ZIO which is just like traits that you swap in and one is okay one feels less functional but like ultimately like observationally the state monad is equivalent to state like you are modeling state to some degree so that's all I really care about and the implementation is kind of just [censored] anyway so there were some lessons in that of just over fetishiz like seeing this fetishization this tendency to fetishize implementation details that my whole career I've sort of tried to recoil from and see like, okay, is there something that's just like a little dumber, a little simpler that maybe doesn't give you the same intellectual high, but if you think about it practically, just it works. And I think what has helped is that I like building [censored] things that work. I like building I like animations. I like making apps. I like making websites. So, I want to do that as efficiently and quickly as possible. And relax a little bit of the like my end product isn't some beautiful first unified theory of programming. It's making something that's practically really efficient and fun to work with.

**Bill Frasure (uncertain)** [[00:44:23](https://youtube.com/watch?v=BBFHAtO5sQE&t=2663)]

Compositionality is part of that. Sorry,

**Bill Frasure** [[00:44:25](https://youtube.com/watch?v=BBFHAtO5sQE&t=2665)]

I was going to say like I just appreciate lowering the barrier to entry. You know, when we were working on our book, it was a very engaging task to see like what terms can we drop out entirely, like no monad, no flat map. And like each time we could eliminate one of those things, it was this realization of like, okay, more people can use this now. And but that was still working in a language where you had to have that discipline and know like oh don't don't reach for any of those more complicated pieces but if you've just distilled it down into the language you know James has these Zen of James Zen of Scala skills meant to you know guide the agents to write the code in the way that he sees fit and we were talking last night about, Okay, what would the zen of Blood be? Or do you even need it? Like, does the language just inexurably push you in that direction already without needing to load people's heads up with all the don't do this, don't do this, like try to stay on the straight and narrow.

**Kit Langton** [[00:45:39](https://youtube.com/watch?v=BBFHAtO5sQE&t=2739)]

So, well, I do I do I do have some skills. Yeah, I can I can I can get you those later.

**Kit Langton (uncertain)** [[00:45:46](https://youtube.com/watch?v=BBFHAtO5sQE&t=2746)]

Grow. [laughter]

**Kit Langton** [[00:45:47](https://youtube.com/watch?v=BBFHAtO5sQE&t=2747)]

Yeah. Yeah. Math skills, psychotic skills. One of the fun things that is ideally, yes, ideally a more constrained language forces one way of doing things. That is just the best way that allows us to make cuts like yeah, once again like every piece of soft just take it to the like what I was saying before about Conway's law and compilers being sort of having to be generalized because they don't know who's going to write the apps. So they sort of have to find some least common denominator implementations that appeals to everybody so their language can grow. If you can build the language and the ecosystem at the same time, you can find the minimal set that works for everything. And you can make certain trade-offs. You don't have to like get a bunch of people to agree. You can be like, "Oh, no. We're all going to do it this way." And you can change everything at the snap of your fingers in a day with, you know, rewrite rules and a swarm of DeepSeeks. So we're gonna keep doing that as I discover things.

**James Ward** [[00:46:42](https://youtube.com/watch?v=BBFHAtO5sQE&t=2802)]

So as an example to that if you see that many people creating libraries or apps or whatever on Blood keep running into the same pitfalls then it's like oh let's actually just go fix that in the language and make everybody you know get their agents to adopt the new the changes so that we add guardrails where we were maybe missing them.

**Kit Langton** [[00:47:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=2824)]

Yes. Yes. Yeah. Pretty pretty much currently working on a rewriting system for upgrades of the language which is basically something like Scala migrations I mean lots of languages have this so some deterministic set of rules that'll just do all the renames for you and then where where it can't do a rename it'll sort of output some sort of decision to your agent or there'll be a change log or some combination of these things giving it some docs and guidance where it's a little more finicky so you can use both you don't I don't want to waste people's tokens with all these rewrites but I do want to make sure that can evolve the language and not have it die and not sort of be, you know, hobbled by what you sort of needed to have with previous languages to get adoption, which is like, I promise I won't make you rewrite your code every six months so you can adopt this in production. People are already rewriting hundreds of thousands. There've been there have been, I think, 40 million lines of Blood written in the last on GitHub in the last like 24 hours. We're now just a my million line codebase is a small drop in the Blood bucket, if you will.

**Bruce Eckel (uncertain)** [[00:48:03](https://youtube.com/watch?v=BBFHAtO5sQE&t=2883)]

And so

## Cancellation and structured concurrency [[start 00:48:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=2884)]

**Bruce Eckel** [[00:48:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=2884)]

I have a specific question about cancellation is a notoriously difficult problem and Java probably for a couple of decades had a broken cancellation mechanism and it seems like you have somehow figured that out because it's you know it's built in to the when you're when you're running multiple things and it's like yeah, first one that wins it automatically cancels the other. How does how did you figure that out? What's how does that work?

**Kit Langton** [[00:48:40](https://youtube.com/watch?v=BBFHAtO5sQE&t=2920)]

Good question. So that luckily in the last couple weeks after I brought the sort of the compiler to the codebase I've had some some help from the team in particular Adam Adam Hearn who you might know. [laughter] So I first met him you know four years ago working on Kyo Flavio's project and which is very exciting and so and that project had a big component of you know concurrency to it. I mean Flavio is like a concurrency genius having done all like the Twitter future stuff and Adam I think absorbed some of that knowledge so he helped me out a little bit with the concurrency story. I knew I want structured I knew I wanted structured effects. Yeah, my thinking here was the well a couple things at a meta level when writing so much code you have to focus and part of the process of having used robots to an extraordinary degree an absurd amount of tokens. Because before this we built like this Rune library in Rust which has also done pretty well which is a giant Rust project that was sort of just a side project. And the idea is when you're working on one of these things, you do progressive refinement, progressive rendering of the thing. So it's sort of like, you know, sculpting or clay or gardening, I suppose. Where I focused my efforts on the what I thought was the most important design decisions. And I did leave certain things to the agents knowing that I would come back and refine them later. And depending on my area of expertise what have you where I had more opinions where I could just trust the robots you know at the lowest level with LLVM not area of expertise but the robots seem pretty good at LLVM I'm sure there are many optimizations there and now we're starting to look into that more and more with people who actually know what they're doing so with concurrency I knew I wanted ideally structured concurrency because that was that sounded fun and good but the idea is and I did spend a good amount of my prompting and time looking at the trade-offs here. I think what I spent the most time of it on the beginning was definitely the lifetime situation and the and the borrow checker and then and then also concurrency and how that would fit in with the effects like how do I square the circle of effect systems, the memory system and concurrency and can that even all work together? Does that even make sense? Can I get the like the best of all worlds? And it turns out that to some degree you can rely on operating system threads. That doesn't work. There's like one case where that doesn't work out so great. Because green threads are kind of expensive. Stackless async is kind of adds a lot of complexity to the compiler and the memory system and the borrow checker and all that stuff. So my thinking was like with everything else if the common case is really fast maybe for those special little cases where you want to go to be super fast in a rare case like you know you're writing an nginx you can you can sort of you don't need to have one syntax or one language feature that works everywhere which I think generally language authors like to have it seems nice it seems like it's a very human-facing principle you might be able to in some specialized cases proportionate to their frequency in real world code bases opt into some slightly less ergonomic uglier syntax. So we have like a reactor thing that's like hyper optimized for these particular cases that in those critical things you write your code a little differently and it's only it's most users aren't going to do it. Most users are going to work on the high level stuff but yeah most code doesn't have a 100,000 blocking websocket connections in it that need to remain idle. So that's this kind of benchmaxing. But even though we still I think do very well in these benchmarks by just using a slightly different formulation. But a AJ who [censored] we call him AJ at OpenCode unfortunately because there was a predecessor Adam [laughter] but Adam Hearn is helped out a lot on the concurrency stuff and has been polishing that and looking into the trade-offs. So he's he's made that good. I just want to make sure it's possible.

**James Ward** [[00:52:52](https://youtube.com/watch?v=BBFHAtO5sQE&t=3172)]

The way that it works today is you've got the structured concurrency which is built into the language. You know, you've got all the good things there. The EasyRacer implementation and Blood is mostly good. There's a few

**Kit Langton** [[00:53:05](https://youtube.com/watch?v=BBFHAtO5sQE&t=3185)]

Mostly good. Yeah. Tell me what's I mean once again like I wanted to write the EasyRacer. I looked at a few of them like these look good. That one looks a little uglier. Then Adam took over some of it. So I'm not even sure if it like Yeah. Show send me the shitty results and we'll see what we can do.

**James Ward** [[00:53:19](https://youtube.com/watch?v=BBFHAtO5sQE&t=3199)]

I will. But so you've got the high level API which is which is fantastic and I think for like you said for many use cases it's sufficient and then you've got the lower level API. I was curious does are those actually like stacked like does the does the high level concurrency stuff build on top of reactor or are these really two separate APIs?

**Kit Langton** [[00:53:40](https://youtube.com/watch?v=BBFHAtO5sQE&t=3220)]

They're they're they're two separate APIs generally unless they've changed since I've last looked at them. [laughter] So yeah, I mean yeah to be honest like this is an there are some parts of the programming language I focused more on and some less. This is definitely one that's for me. Well I'm lucky to have Adam here. There's some parts that other people are focusing on at this point, some parts that I'm focusing on and some parts that are less consequential and seem to be okay. But literally all my day is every day is just going through in priority order. Show me examples. Show me the best code. Show me the worst code. Let's look at the worst code. Why is it the worst code? And coming up with rules like how can you even iterate on something of this size? You can't go file by file. Well, sometimes you can, but I the goal is like I have to come up with systems that work at the highest level and then broadcast them down drop them down. So, make skill files, make make guides, make docs for code style, for nomenclature, for lexicography, for, you know, etymology. I like you can be such a pedant at this level too. Like I back in the ZIO days I manually or with you know I wrote code by hand to gather all the functions and function names and patterns up and try to categorize them in a in a in a Google sheet and went through it to try to make sure that like the everything was patterned the same way. You know is it if we have par as a prefix or is it a prefix or is it a suffix? What if you par but you're also doing it you know in some other way like how do these modifiers always go in the same order? If you have a if you take an a modifying function okay we append the word width to it. Is it with par or par with is it is it you know is it is it past tense for is this consistently applied? I tried to make it as consistently applied as possible because one of the things that I like about the UX like I think of programming languages back in the day when we wrote them by humans and read them as humans to me it was just like another product. It's just another piece of UI. It's just the UI is textual. So, my favorite part of UI and UX is like that I kind of learned being an Apple fanboy as a baby as a kid was this experience of delight where you because the patterns are so consistently applied and so thoughtfully applied. You have the impulse to try something that hasn't been taught to you. It's like it's like good game design as well. And you try something based on ideas. You have a feeling it might work and then it does and you're like, "Oh my god, I'm just I've somehow learned this machine and it's amazing. It feels like magic." So that's kind of what I wanted from programming languages back in the days. Like it is so consistent with its ideas and its application of them that you sort of just get an intuition for what can be extrapolated. And of course agents will do that too probably, right? It's like this is one way of dealing with the context limits and the fact that it's not in the weights is if you're super consistent with how you name everything to a level of pedantry. Like I had it like go through and come up with there's this whole guide of just breaking every function apart with every single kind of thing and there's a there's a rule set and there's some linting rules for how it orders function names together. Once I came up with that guide I could be I could go super pedantic on that for a few hours and then I could say like now make it so and then just the DeepSeeks propagate pour down the system or some deterministic linting scripts and make it so. So I don't know if that answered some of your questions. I definitely am rambling once again. My brain is just batter.

**Bruce Eckel (uncertain)** [[00:56:52](https://youtube.com/watch?v=BBFHAtO5sQE&t=3412)]

Yeah.

## Development timeline, memory, and inferred lifetimes [[start 00:56:53](https://youtube.com/watch?v=BBFHAtO5sQE&t=3413)]

**Bill Frasure** [[00:56:53](https://youtube.com/watch?v=BBFHAtO5sQE&t=3413)]

So, and you know, as you came up with those rules and everything, like I'm curious the shape, the attributes of the language. Did it vary wildly and then, you know, start to taper off as you approached actually launching it and releasing it to the outside world? Or has it just been making consistently drastic changes up until the moment that you launched it? Because it is so quick to change and you can rebuild your entire ecosystem of tools and make sure that it still covers those needs. Like yeah, did it start to calm down or is it just vibrating and changing ever more rapidly?

**Kit Langton** [[00:57:46](https://youtube.com/watch?v=BBFHAtO5sQE&t=3466)]

Well, yeah. So, I can tell you a little bit about the timeline. I think I think I started this on Halloween. So this hasn't even been two months yet. So the first version was written in Rust because I was like that's fast. It'll be a compiler language. I didn't I didn't even know if I wanted to self-host it right away. And so I wrote I think I worked on the Rust version for a few weeks and it was it was really fast at the beginning and I was experimenting with all these different patterns in terms of lifetimes. The actually the first ideas so for every problem as I was saying like I just do a swarm on give me all possibilities and let's talk about it so for the memory system like how do I make this fast and efficient what are the best ideas read all the white papers read all the other languages give them to me let's talk and understand as much as I can as much as is necessary and at first I was going to do like a Hylo swift thing I found these different languages like Hylo H-Y-L-O which is sort of swift this like mutable semantics thing where like basically everything is automatic reference counting and there were some ways of doing that super efficiently kind of like what Roc does where you know if you know there's only one implementation you can just modify in place otherwise you copy and write and stuff like this and that was that was like the design for a few weeks until I realized this actually there's a limit to this like if you want to be as fast as possible if you want to be as fast as Rust or faster than Rust which I mistakenly posted about in my initial tweet faster than Rust well, if I want to hold if I don't want to embarrass myself, I actually have to make this faster than Rust. So, I have to use an origin checker. I either have to sacrifice memory safety and go the Zig model or I have to I wanted I wanted a memory safe language. I think that makes sense for making agents just write goop to trust it to some degree statically. So, I needed to have some kind of origin borrow checker, but God, I really didn't want to see lifetimes. I really didn't want to see the ampersands everywhere. And ampersand mut and stuff like this. So I just kind of that was what I spent I think the most time iterating on at that point and just change and that was a major feature that changed pretty early a bunch of times until I f I did a bunch of research I realized that okay one of these compiler authors I think Niko Matsakis I it's probably a complete corruption I think phonetic half-remembered version of his name I don't even know but so one of the core Rust authors wrote a blog about how okay well lifetimes aren't actually necessary and if we could start again, we would do it this way, but of course we can't. So I was like, "Oh, that's cool." And then Mojo came out and has their own sort of take on it, even though they're trying to be Python, so they have some other constraints that they have. So it's not ideal either. But I realized eventually like what you really need is to just know what like what the sort of this origin system, I think, is how Mojo calls it. If you have a function that returns a value like say a struct, which parameters in that struct came from which of the inputs or might come from which of the inputs if there's some conditionals some branching happening in the function body like how do you track for this output it might have come from one of these two things so that if you call it you can see like oh can I borrow this now again or not or you know can you maximally allow someone to call something get back a struct on certain parameters of that struct, you can pass them around, but not others. Like first of all, Rust's lifetime syntax, you have to make that all explicit. And because it's so verbose, You end up most of the time like not being as optimal as you can. And there's some things that like Rust could have had an even more complicated syntax to have maximal knowledge at compile time, have all the static information available, but because they wanted to be a human, even though some might say that Rust is not a human readable or writable language, they it certainly was. And the trade-off was, okay, you're going to you're going to pay this cost of learning this to get these extreme gains and memory safety, this magical beautiful property, which is like super cool. And that's why it like got adoption anyway, despite being relatively unreadable compared to Python, right? You're willing to make that trade-off. But even then, they could have they could have made further trade-offs. They were also sort of stuck in the in the mode of the source file is the source of truth which means that if there are some lifetimes well that has to be in the source file and not just all inferred by the compiler so you don't like change things later because it's this key thing of the language but I slowly realized through different experiments and prototypes that you can actually infer all this [censored] and you can therefore have even more information than Rust has always like basically every struct for every parameter has its own lifetime if you will and it's all inferred and automatically propagated through the system which is [censored] cool. And that will allow it to be faster. Like part of the reason why it's faster than Rust is because it's practically faster than Rust. Yes, you could go through and add lifetimes literally everywhere to everything. We have more static type information automatically available to you. So we can make more optimizations. There are a few other things that are happening too, but yeah. Anyway, that's a that's a my god what a ramble. I went off of your question. I can keep the maintenance timeline but

**James Ward** [[01:02:43](https://youtube.com/watch?v=BBFHAtO5sQE&t=3763)]

So I think in the past the assumption would be that oh if I put this lifetime implicit lifetime or no inference infer lifetimes if you put that into the compiler god your compiler is going to be so slow right like like maybe like somebody's probably tried this and it was so slow it just wasn't worth it but then somehow you figured out how to do this in a way that was that was super fast which is, you know, maybe could only be done with swarms of agents trying all sorts of different things or something. But

**Kit Langton** [[01:03:17](https://youtube.com/watch?v=BBFHAtO5sQE&t=3797)]

Yeah. Yeah. I mean, there are a few other reasons for this, too. Yeah. Like once again, like the once again that sounds rude. But I vaguely mentioned way before in my many word salads. That the unit of work is the definition here like from Unison, not the crate. So the crate was sort of an opaque thing, but we sort of see down into all the definitions. So we can optimize globally in some ways. And and yes, we basically treat the Blood store as a as a little mini database. It's like a little custom sort of RocksDB situation. That all the all the definitions are stored in. So when you make a change and the signature is it changes because maybe you've added something that changes of the lifetimes even though they're not in the signature you've still changed the type signature the sort of the ambient hidden type signature. It the compiler knows that and it propagates that up the tree invalidates and rechecks everything it has to recheck. Maybe it'll say up way up the tree that oh now you can't borrow this thing and you'd be like oh oh [censored] I'll undo this then. For various reasons, Rust didn't want to do that because it would have just been this mysterious thing that you needed to rely on the compiler for and the cache for. But yeah, it turns out it's not that slow. And it's indeed faster in a lot of ways to the other decisions. There might be some trade-offs there. It could be even faster if we did force the agents to write all those things out. But once again, eventually where I'm going with this is to not have the text and just to have the store. So that'll basically be the same the same thing. They'll write it once, you calculate it once, and then you have perfect knowledge of like what the agent's actually editing and what needs to be invalidated. So, yeah,

## No imports, and mutable by default [[start 01:04:57](https://youtube.com/watch?v=BBFHAtO5sQE&t=3897)]

**Bruce Eckel** [[01:04:57](https://youtube.com/watch?v=BBFHAtO5sQE&t=3897)]

One of the things I noticed was that or we discovered last night is that you chose not to have any imports, which is a fascinating idea because you realize, oh, the imports is actually just a convenience for humans so that they don't have to write out, they don't have to fully qualify everything. But if the AI is writing it, it's actually easier for humans to read because they don't have to go, "Oh, what what import made this happen?" Is that am I on the right page there?

**Kit Langton** [[01:05:31](https://youtube.com/watch?v=BBFHAtO5sQE&t=3931)]

You are correct. [laughter] To some degree it's an accident like a lot of other things where it's just like, "Oh, I didn't prompt it to make import statements and everything was working and then I was like, oh, I don't have imports." And I was like, "Should I add imports?" It's like, "Well, this if I go to the store first approach, you don't need imports because everything is just referencing its other type so that doesn't really matter." And I really wanted to start with the store first approach. I eventually went with file first just for convenience. And it turned out it was fast enough so I didn't need to worry about that just yet. So it's back on the queue. But actually it further realization like so much in creating things like you some things are accidental, some things are purposeful and in some of those accidents you as you continue to refine you know there's serendipity. You realize that things work. And for this with my sort of obsessive pedantic nomenclature linguist skill file thing is well now you don't have to worry about all this other junk if everything is qualified all the time that well that qualifies it. That's perfect. You don't need to have I every error type in the guide is now just error. So it's because it's like whatever it's http error or it's http.client. And you never have this issue where you have to like alias like all this problem in Scala at the top where we got to oh now I have to make it now in this file it's going to be HTT H error to fat arrow HTTP error and then so the types look different in every file. No no now everything is the same. So it's actually easier to read and understand as a human. You just look at it and you're like oh that's the HTTP error that's the other one and it's always consistent. So I'm actually very excited about the fact that there are no imports now because everything gets to be qualified. And you it's explicit and unambiguous and I don't have to write it. So yeah, it can be a little slightly more verbose. That's one of the trade-offs. It's one of the constraints that have been lifted.

**Bruce Eckel (uncertain)** [[01:07:16](https://youtube.com/watch?v=BBFHAtO5sQE&t=4036)]

There's the brains. How are the brains?

**Bill Frasure** [[01:07:20](https://youtube.com/watch?v=BBFHAtO5sQE&t=4040)]

Brains are excited. The mutable by default. I know that surprised us and then you know pretty quickly we realized like okay like if it's a local variable it's mutable and it's only when things start to get passed around elsewhere that you need to convey that to the language. And that seemed like a really interesting ergonomic just natural way of doing things of well as soon as it matters that this thing is mutable we're going to start flagging that and you have to embed it in the code but otherwise it's just a local like you can go nuts with it.

**Kit Langton** [[01:08:05](https://youtube.com/watch?v=BBFHAtO5sQE&t=4085)]

Yeah. I mean, I've always been a fan of local mutability, right, to the ZIO, right? The people who write the most functional code also write the most disgusting mutable code imaginable because to make it pretty on the outside, you have to like hide just demonic monstrous implementations that are mutable and unsafe and just test the [censored] out of them. So, there's there's some of that in there, I think, which is yeah, like if it's all local to one function, the agent can track it, it's totally fine. What's the worst that can happen? It's only when you start like the real challenge of mutability is you pass it to some harmless looking subprocess and subprocedure and it then mutates it and your whole world breaks. But this was once again like the result of sort of some experimentation just some just I just didn't hyper optimize this aspect of the language and then when I came back to it I was like huh well everything is working. I don't have a distinction between let and let mut. But I did spend some time going back and forth on this until I realized like, oh yeah, this is actually better. And we still parse let mut versus let in case agents think Rust, but then we just remove the mut and just tell them in a in an error message or in a in a warning or just an update. So there's a lot of that as well.

**James Ward** [[01:09:15](https://youtube.com/watch?v=BBFHAtO5sQE&t=4155)]

In some ways this is just like admitting to the reality that I would sure love the idea of immutability everywhere just is a really nice idea and then the reality that we had to be forced with what you mentioned was that we would always just hide the mutability you know away from people but of course it had to be there somewhere and so I think it was just like like I don't know the practical

**James Ward (uncertain)** [[01:09:41](https://youtube.com/watch?v=BBFHAtO5sQE&t=4181)]

The practical

**Bruce Eckel (uncertain)** [[01:09:41](https://youtube.com/watch?v=BBFHAtO5sQE&t=4181)]

Van curse you van

**Kit Langton** [[01:09:44](https://youtube.com/watch?v=BBFHAtO5sQE&t=4184)]

Yeah. I mean, yeah, sure. Maybe inference nets will take off. Like, there's so many ways that this language will just be swept under by the next wave of insane innovation, different CPU architectures, whatever. You know, quantum computing, interaction nets, something else. But I'm pretty excited for the current set of systems. I think it'll have a good at least few weeks. Ideally, it lasts forever and sort of evolves into the lifeblood of civilization. But we'll see. So I have a question

## Python interop and the early ecosystem [[start 01:10:05](https://youtube.com/watch?v=BBFHAtO5sQE&t=4205)]

**Bruce Eckel** [[01:10:15](https://youtube.com/watch?v=BBFHAtO5sQE&t=4215)]

About So one of the great things about Rust is that it makes wonderful Python extensions.

**Kit Langton (uncertain)** [[01:10:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=4224)]

Mhm.

**Bruce Eckel** [[01:10:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=4224)]

Because doing it in C was a problem that people tried to solve for decades and then all of a sudden Rust came along and now you have these great Python extensions. Is it possible to make Python extensions in Blood?

**Kit Langton** [[01:10:39](https://youtube.com/watch?v=BBFHAtO5sQE&t=4239)]

I think so. I think already it is. Yes, this is I told it to. If it didn't do this, I'll be very disappointed. Because yes, yes, obviously we do some inference here at OpenCode at Anomaly and very much want to get it in our in our stack even though we don't use too much Python, But nonetheless yeah, interop with all languages is a goal. Obviously, the end state will be everything is written in Blood, but until then to help people ease into it, to help the agents ease into it. But I do wonder though, man. It's just it's so funny like clear I was hoping this would be the case. This was part of the theory that rewriting is cheap now like that's been proven in various ways the timeline man has been mind mindboggling. This is there's already like an ecosystem. They're already like day one 12 hours after that there were like actor systems there were people posted it on Cloudflare Wasm just like people are building companies around it. I'm like guys it says it's not ready for production yet. Our crypto module is unaudited. Be careful. But it's

**James Ward** [[01:11:41](https://youtube.com/watch?v=BBFHAtO5sQE&t=4301)]

Yeah like 24 hours after your release there's already the awesome Blood GitHub repo with like a hundred different libraries and apps and all sorts of things on it games. Go to the Discord just pop in the Discord and it's just like there's a message every

**Kit Langton** [[01:11:58](https://youtube.com/watch?v=BBFHAtO5sQE&t=4318)]

3 seconds and everyone has the name username Blood for some reason. I don't know what's happening in there. I'm generally afraid of Discord. But we some of our team of zoomers are poke in there and look around. I pop I pop in there once in a while to drop a one of my many 3D generated Dax head videos. That's where they go.

## Bill's day-one ports and the n-body simulation [[start 01:12:20](https://youtube.com/watch?v=BBFHAtO5sQE&t=4340)]

**Bill Frasure** [[01:12:20](https://youtube.com/watch?v=BBFHAtO5sQE&t=4340)]

I have more general question about the language in a moment, but just, you know, my day one experience. So I've got a pile of applications that I've cobbled together over the years and most of them in Scala and like Scala ScalaJS web apps

**Bruce Eckel (uncertain)** [[01:12:41](https://youtube.com/watch?v=BBFHAtO5sQE&t=4361)]

C++

**Bill Frasure** [[01:12:42](https://youtube.com/watch?v=BBFHAtO5sQE&t=4362)]

Yeah we we'll get there in a moment. And so they've all been converted to Blood now. So for my just kind of personal day-to-day family usage it's running on Blood no problem. And that kind of happened too fast. I was like, "All right, well, what's next?" [laughter] The C++ program for it's an n-body gravity simulation. Like, all right, let's see what that looks like in Rust. And

**Bruce Eckel (uncertain)** [[01:13:16](https://youtube.com/watch?v=BBFHAtO5sQE&t=4396)]

In Blood?

**Bill Frasure** [[01:13:17](https://youtube.com/watch?v=BBFHAtO5sQE&t=4397)]

Blood. Blood. No, sorry.

**Kit Langton (uncertain)** [[01:13:18](https://youtube.com/watch?v=BBFHAtO5sQE&t=4398)]

How dare you?

**Bill Frasure** [[01:13:19](https://youtube.com/watch?v=BBFHAtO5sQE&t=4399)]

Not Rust. I don't care what it looks like in Rust. And so this C++ version that I've tinkered with over the years locally I could run about 150,000 particles and it could, You know, treat them pretty well. But even that it would run slower than real time. I'd have to accumulate the results and then render the output file. So of course I say let's let's see the Blood version. Let's see it in a browser. What What can we get going here? Almost instantly, the 10,000 particle version worked. 15 minutes later, okay, we're up to 25,000 particles. I'm viewing it on my phone. It's real time. This is great. As we were doing other things last night, exploring the language, I would just check in with it and keep pushing it to, hey, try to use the GPU on mobile processors. And as of last night, I had a version that could run a million particles in my mobile browser. [laughter] And so I get it. You're you're telling users this is pre-alpha, it's not audited, yada yada yada, But the fact that I could do that your particle your n-body simulation is probably safe to external exploitations, but maybe not. I don't know. [laughter] But just that and the agents being able to bootstrap off of what you've built here, of course people are going to go run wild with this.

**Kit Langton** [[01:15:08](https://youtube.com/watch?v=BBFHAtO5sQE&t=4508)]

Oh, no. I'm very I'm very excited. Yeah. No, it's amazing. I mean, the real meta though, if you haven't seen, is to then rewrite your write it rewrite it in Blood, but then rewrite it back in the other language and then rewrite it in Blood again and keep going back and forth until you reach a fixed point. That's the that's the that's the meta on the internet for some people.

**Bill Frasure (uncertain)** [[01:15:25](https://youtube.com/watch?v=BBFHAtO5sQE&t=4525)]

Is there a fixed point like

**Kit Langton** [[01:15:27](https://youtube.com/watch?v=BBFHAtO5sQE&t=4527)]

No, I don't think I think Blood will I think Blood is going to win. But it's worth it to try ping ponging a little bit.

## Evolving the language, native apps, and general-purpose use [[start 01:15:34](https://youtube.com/watch?v=BBFHAtO5sQE&t=4534)]

**Bill Frasure** [[01:15:34](https://youtube.com/watch?v=BBFHAtO5sQE&t=4534)]

So my other general question that I alluded to is like okay you've released this language which will continue to improve and evolve. Were there certain things that were on your wish list for the language that you had to just say h we can't do it. We want to get this thing shipped maybe in a Blood two or is this are we now at a point where there will never have to be a Blood two. You can just keep changing the language and adding or changing significant features along the way. Like have you is anything written in stone here such that like okay if we want to take the next step we will just have to leave Blood behind.

**Kit Langton** [[01:16:25](https://youtube.com/watch?v=BBFHAtO5sQE&t=4585)]

No I want Blood to be liquid if you will and evolvable. Absolutely. So, I mean, I think there's so many ways it could go. But yes, I think the past, as I was kind of alluding to before with Rust's constraints of always being backwards compatible. I definitely don't think that's necessary or useful where we're going. There's something I tweeted a long time ago when AI first sort of when ChatGPT first came out got me thinking about I was reading this book at the time called The Nature of Technology by Brian K. Arthur or something. Is this really heavy sort of boring book that treats technology as sort of it tries to like mathematically or compositionally describe technology. All technology is sort of a at its core an exploitation of some natural process and we then capture it as people and turn it into modules and sort of build this compositional hierarchy of things which if you keep desugaring all turn into natural phenomenon. Which is which is interesting. But he also talks about paradigmatic shifts in the language in certain sometimes there's like the core substrate the core tech technology shape changes right we go from steam to electricity the internet now obviously AI is one of these things these moments where it sort of it causes a grand recombination of everything this the dissolution of the most fundamental parts and the and the reconstitution of larger systems one of the examples he was big into like aeronautics so one of the examples he gives is the advent of flybywire planes so before fly by wire and I don't know much better myself. This is just a rough paraphrasing. I'm going to be pretty stupid but aircraft needed to be inherently stable because it was there was a little pilot in there gripping a joystick and if they let go it couldn't just like for half a second or just like didn't hold perfectly tight. It couldn't just go careening into the void and explode. So it needed to be like inherently stable so it can like cruise a little bit. Obviously there's a trade-off there. That means you couldn't go careening off if you wanted to go careening off really quickly because like say a missile was heading at you. You know they could you could probably you can only turn so fast. So for various reasons you wanted to move faster. With fly by wire allowed this advent of technology allowed you to be much more acrobatic in the sky at the cost of not no longer having an inherently stable craft. It's kept stable not inherently by the machine but it's kept stable by a very complicated system of electronics and avionics. But [laughter] so when when I was reading that and the AI was coming, I was like, "Oh [censored] yeah, things are going to change dramatically in terms of what like what does it mean to be inherently stable in software?" Well, one obvious way is like semantic versioning and backwards stability if you can rewrite everything in a day. Like why why do we have semver is because well okay we have this vast network of programs that need to with slow slow moving slow updating programs that all need to somehow evolve together updated by humans and therefore we have to have these contracts at some other level I was thinking like with server client architectures like okay we have these also contracts that are very stable these API contracts and maybe eventually you know it'll just be prompt in output out sort of like a whatever graphql 2.0 I know it's just it's just like if the machine can just semantically understand the query and can it can implement on demand whatever is most efficient to returning the results could be interesting. I don't know if that's coming anytime soon, but where it's relevant in this language at least, it's like, oh, okay, we can we don't need to have an inherently stable language anymore. But for all intents and purposes, it'll be flying. Like that's the thing about the planes aren't crashing. They're just not inherently stable anymore. So, it's just that we won't have inherently stable semver necessarily. I might still have semver. It'll just be like we'll be at Blood 89 in a in a in a few weeks once we go 1.0. For now, it's all 0.0.23 or something. So we'll just stick around here for a while. I still want people to update. So we have, as I mentioned, I'm working on that rewrite system and I'm going to have change logs that the agents should be able to execute on. But yeah, I think it will naturally slow down to some degree until there's a moment, a technology, something else that comes along where it's like, oh wow, we can gain like I don't want just Blood to die. I be like, let's all right, if you were using Blood, you can even make a fork of the Blood compiler that still exists in that world. Sure. Or you just don't upgrade. Or you just tell your robots to change it to this new way and maybe rewrite everything. Most of it will happen automatically. The robots will certainly get faster at this by then. And you will be able to unlock this new property. So I'm I'm very open to I just want the observational effects of the best possible language for the time. Willing to willing to sacrifice other sort of things that don't really matter.

**Bruce Eckel** [[01:21:01](https://youtube.com/watch?v=BBFHAtO5sQE&t=4861)]

So what about things like you know more real fundamental things like well even operating systems but also mobile native apps I mean is that

**Kit Langton** [[01:21:13](https://youtube.com/watch?v=BBFHAtO5sQE&t=4873)]

Yeah it's already yeah we're already we already have an iOS app of the OpenCode app a lot of stuff's going to come in the next few weeks so that's it's yeah the Blood core obviously some natives just because you obvious you have to interoperate with the Apple SDKs and you want it to look like a nice looking app. But you can do it both ways. Like once again, seeing the fork in the road, you take it both. Let's have both. If you want to have it all Blood, the whole thing just running inside of a metal sort of canvas surface, do that. If you want more native app experience, sure. Well, all your logic can be in Blood and much faster, but you can have still the sort of the native liquid glass.

**James Ward** [[01:21:55](https://youtube.com/watch?v=BBFHAtO5sQE&t=4915)]

I think it's a interesting trait. Like it's really hard to create an actual general purpose programming language. Like you know many most general purpose programming languages say they're like could be used for everything but likely get used in one domain like they're mostly used for servers or mostly used for mobile apps or whatever. And somehow it seems like Blood is actually general purpose. Like you built your, you know, Wasm particle simulator and then you turned it into a desktop app that ran natively. I was building, you know, servers and MCPs and stuff with Blood and CLIs and you know, it's just like that there's just it actually seems like it works in many different domains. And what we've seen people already in the last two days doing with it seems to be holding true for that. That yeah like like it actually can be used as a general purpose language.

**Kit Langton** [[01:22:51](https://youtube.com/watch?v=BBFHAtO5sQE&t=4971)]

Yeah. Yeah. Yeah. I mean what so initially I did want Yes. It to be everywhere like one language for everything. Why not? And initially I thought if there could be some other ways of achieving that where like okay maybe you have an opt-in borrow checker an opt-in Rust version then you have the high level equivalent as well. Maybe some you know you can certain packages can opt into one or the other. But I kind of slowly realized well that doesn't really make sense because they need to work in both context. Maybe that's possible. But soon after it turned out it wasn't necessary. Like maybe the agents can handle it by getting rid of lifetimes. It's not that low level. Like the only reason we have the so-called two language problem of the high and low-level languages is because most people just it's for it's for once again human writability and readability. It's like I just want to write a simple script. I have to type every character. Let me just use Python. Keep it really high level. I don't care if I take some performance sacrifices or will interrupt with like a library that's been maintained that's really just a facade over C. And then if you really want to juice the whole system, you go into Rust and you pay the cost of the verbosity and the pain of the borrow checker. But clearly everyone was rewriting their apps in Rust. So like that was already being proved the thesis of like okay agents will allow you to you like extreme extremely distend the elaborate strangeness budget the tax on people because people who would have never written Rust before are now writing their web apps in Rust. It's like okay well can we take that over? Is Rust the end of the line really? What if we keep extrapolating? And it turns out it's actually more readable than Rust too. So that was just an accident. I wasn't expecting that to happen. I was I was like comfortable with figuring out what the ideal solution was if like I really wanted to see the thesis to the end of if we're not rewriting or reading the code anymore, where can we go with this? But it just turned out that oh there was just some place here that was just unexplored anyway. Like this language really could have been written by humans and written by humans. Like the language itself could have been written before AI and it could have been used before AI. I think I would have liked it actually a lot but it turns out Yeah. Wow. Cool.

## Committing to a language, the response, and the name [[start 01:24:55](https://youtube.com/watch?v=BBFHAtO5sQE&t=5095)]

**Bruce Eckel** [[01:24:55](https://youtube.com/watch?v=BBFHAtO5sQE&t=5095)]

Here's a question about so I know a lot of language designers and over the years and one of the things that I've noticed is that because you you've bounced around from thing to thing for a while and when you design a programming language at least historically it basically becomes your life. Are you ready for that?

**Kit Langton** [[01:25:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=5124)]

I mean, yeah. Yeah, absolutely. This is the most excited I've ever been about anything. And once again, like I can I want to use I want to test this language on other projects. So, it's just like there's literally no compromise. Like during the writing of this programming language, I also made all these marketing videos for Anomaly. I don't know if you saw any like the weird I mean the I made the apps as well. You know, the Hex and Spaceman and all these other mobile apps. So, I've been working on everything across the stack the entire time. Like I'm having the time of my life and it's just unreal. I hope it lasts. I hope it'll be cool if it lasts, but I'm I'm all in. I mean, I have I have it's embarrassing the level of my vision for this project. When I'm going to you know, the ambition is totalizing. I'm open to it failing dramatically or sort of pathetically, but nonetheless, I'm going to shoot for it because this is like clearly a crazy time and I'm crazy lucky to be in this place at this time. So, yeah, I'm I'm ready to Blood will be maintained for the next few weeks. [laughter]

**Bill Frasure** [[01:26:33](https://youtube.com/watch?v=BBFHAtO5sQE&t=5193)]

If Blood is the loser, I am so excited to see what the winner Yeah. Yeah. Me, too. [laughter]

**Bruce Eckel (uncertain)** [[01:26:41](https://youtube.com/watch?v=BBFHAtO5sQE&t=5201)]

Yeah. I

**Bill Frasure** [[01:26:43](https://youtube.com/watch?v=BBFHAtO5sQE&t=5203)]

I was nervous about all the potential futures where it was just Python and Bash jammed together by increasingly powerful LLM and

**Kit Langton (uncertain)** [[01:26:53](https://youtube.com/watch?v=BBFHAtO5sQE&t=5213)]

Or as everyone's going to write assembly like that seemed to be a very common take on the internet,

**Bill Frasure** [[01:26:58](https://youtube.com/watch?v=BBFHAtO5sQE&t=5218)]

Right? That the LLMs were just going to brute force their way into the future with those tools. It was like h that's it's not very satisfying. But seeing them use this tool or possibly the thing that's even better. That is just so much more thrilling. And

**Kit Langton (uncertain)** [[01:27:16](https://youtube.com/watch?v=BBFHAtO5sQE&t=5236)]

Blood 89, dude, is going to be crazy.

**Kit Langton** [[01:27:21](https://youtube.com/watch?v=BBFHAtO5sQE&t=5241)]

I want Blood to disrupt Blood. Like that's the goal. Like I don't want to be disrupted. I probably will eventually. Once again, quantum computers, every application is just a bespoke neural network engineered by other neural networks. This is probably inevitable, but I hope we have a good a good run for a little while or that the code that writes those systems is written in Blood. Would be cool.

**Bruce Eckel** [[01:27:42](https://youtube.com/watch?v=BBFHAtO5sQE&t=5262)]

Yeah, I don't know that von Neumann machines are just going to go away because of quantum computing.

**Kit Langton** [[01:27:48](https://youtube.com/watch?v=BBFHAtO5sQE&t=5268)]

Yeah, I think you're right. I think I think the agents will find a purpose for them for simple, you know, accounting purposes. They don't want to waste their neurons on something so humble.

**Bruce Eckel** [[01:27:56](https://youtube.com/watch?v=BBFHAtO5sQE&t=5276)]

Yeah. Yeah. It all does come down to performance.

**James Ward** [[01:28:01](https://youtube.com/watch?v=BBFHAtO5sQE&t=5281)]

Performance determinism. Were you surprised by the response to Blood when you announced it?

**Kit Langton** [[01:28:08](https://youtube.com/watch?v=BBFHAtO5sQE&t=5288)]

Yeah. I mean, yes and no. I mean, I Yeah. I mean, obviously, yes. But I was I was I've been so excited about this thing for the last Well, obviously it's only seven weeks old. I was excited about it from the beginning. Like, I started writing it. Was it on the way to Costa Rica? We had an offsite. Maybe a couple days before I was like now's the time to try this thing. It seems right. It seems obvious. I'm like I was confused as to why it wasn't happening already. So it's like okay. And then since then it seems probably already people were writing languages. I didn't see them. Now I see all of the languages because they're all tweeting at me and saying this is not like my language. And I was like okay. Or like I came up with these ideas too. I was like okay yeah we all. Yes we all did. Simultaneous invention baby. Generation.

**Bruce Eckel (uncertain)** [[01:28:58](https://youtube.com/watch?v=BBFHAtO5sQE&t=5338)]

But did you make a sick ass video for it? [laughter]

**Kit Langton (uncertain)** [[01:29:01](https://youtube.com/watch?v=BBFHAtO5sQE&t=5341)]

So,

**James Ward (uncertain)** [[01:29:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=5344)]

But anyway, surprising though, like

**James Ward** [[01:29:09](https://youtube.com/watch?v=BBFHAtO5sQE&t=5349)]

There was something special here with Blood because we have now 70 plus agent languages. There's a website that catalogs them and I've looked at a lot of them. There's zero users of all those. [laughter] Like, Blood is the only one.

**Kit Langton** [[01:29:24](https://youtube.com/watch?v=BBFHAtO5sQE&t=5364)]

It's for the agents. It's for the That's the mistake. They made it for the agents, not for people. That's why the subtitle is a programming language for humans.

**James Ward (uncertain)** [[01:29:32](https://youtube.com/watch?v=BBFHAtO5sQE&t=5372)]

That's that was my innovation that really made a difference.

**Bruce Eckel** [[01:29:38](https://youtube.com/watch?v=BBFHAtO5sQE&t=5378)]

Well, and of course the irony is that the programming language is being used by AIs, but it's still readable by humans and enjoyable by humans. Yeah,

**Kit Langton (uncertain)** [[01:29:51](https://youtube.com/watch?v=BBFHAtO5sQE&t=5391)]

Agents crave it. Agents love it. Agents Crave Blood

**Bruce Eckel (uncertain)** [[01:29:55](https://youtube.com/watch?v=BBFHAtO5sQE&t=5395)]

And humans.

**Bruce Eckel** [[01:29:56](https://youtube.com/watch?v=BBFHAtO5sQE&t=5396)]

Oh, that sounds like a

**Bruce Eckel (uncertain)** [[01:29:58](https://youtube.com/watch?v=BBFHAtO5sQE&t=5398)]

A what? [laughter] No, no, they're coming.

**Kit Langton** [[01:29:59](https://youtube.com/watch?v=BBFHAtO5sQE&t=5399)]

What do you guys think about the name? There's been so much naming. I kind of responded a little bit today to the I was surprised like on the Hacker News thing and some around Twitter people are like I like the language, but the name I could never use the name. I'm like, dude, you're full of Blood. Like this is like it's good lifeblood. Blood of my Blood, kid of my kin. What? It's like a Blood. I mean, it's like anything else. You don't want to kill someone. And yes, I may have leaned into a little bit of those aesthetics, but it's fun. It's like The Shining. It's campy. I'm not trying to like hurt people, but it's funny.

**Bruce Eckel (uncertain)** [[01:30:30](https://youtube.com/watch?v=BBFHAtO5sQE&t=5430)]

Yeah. Well, there's

**James Ward (uncertain)** [[01:30:33](https://youtube.com/watch?v=BBFHAtO5sQE&t=5433)]

Amazing. That's

**James Ward** [[01:30:35](https://youtube.com/watch?v=BBFHAtO5sQE&t=5435)]

Well, we should let you get back to fixing all my issues that I filed yesterday. [laughter]

**Kit Langton** [[01:30:39](https://youtube.com/watch?v=BBFHAtO5sQE&t=5439)]

I think I think I've already fixed them.

**James Ward** [[01:30:42](https://youtube.com/watch?v=BBFHAtO5sQE&t=5442)]

Probably. Your agents have been working this whole time. [laughter]

**James Ward (uncertain)** [[01:30:45](https://youtube.com/watch?v=BBFHAtO5sQE&t=5445)]

Yeah.

**Bruce Eckel (uncertain)** [[01:30:47](https://youtube.com/watch?v=BBFHAtO5sQE&t=5447)]

Oh, man.

**James Ward** [[01:30:47](https://youtube.com/watch?v=BBFHAtO5sQE&t=5447)]

Well, thanks, Kit. Wow. I'm so stoked on Blood and thank you for putting your life life's work into this because

**Kit Langton** [[01:30:57](https://youtube.com/watch?v=BBFHAtO5sQE&t=5457)]

My life's work all seven weeks of my life [laughter]

**Bruce Eckel** [[01:31:00](https://youtube.com/watch?v=BBFHAtO5sQE&t=5460)]

Kind of upends all of our lives too.

**Bruce Eckel (uncertain)** [[01:31:04](https://youtube.com/watch?v=BBFHAtO5sQE&t=5464)]

Sorry guys.

## Corrections and Notes

### Sources

- YouTube metadata came from YouTube's player data because yt-dlp was refused with "Sign in to confirm you're not a bot". Title, channel, description, and duration were confirmed there. The upload date, December 24, 2026, came from the watch page data.
- The podcast audio release of episode 128 (Anchor/Spotify feed) was downloaded for voice analysis. Its duration, 5,470.6 seconds, matches the video.
- The show publishes automatic transcripts for earlier episodes, without speaker labels. Episode 128 had no transcript on the site or in the feed when this was prepared.

### How speaker labels were determined

- The caption speaker-change markers (">>") split the text into chunks.
- Each chunk of at least 1.5 seconds was given a voice embedding, and the embeddings were clustered into four groups. The groups lined up with the four participants: Kit's long answers form one group, and the three hosts form three groups.
- The groups were tied to names by content. Bruce says "I'm Bruce Eckel" and James says "I'm James Ward" at the start. The Bill group includes "when we were working on our book", a reference to "James" in the third person, and the day-one porting story.
- Where the voice match was weak, usually for one- or two-word interjections, the label is marked (uncertain). Two short turns at 41:53 are labeled Host (uncertain) because the voice did not separate the hosts there.
- Chunks that the captions did not split at a speaker change were split by hand where the wording shows a change of speaker, for example a question followed by Kit's answer.

### Corrections

Names, products, and terms fixed against the public record or the episode description:

- Bruce Eckle to Bruce Eckel. James Warden to James Ward. Kit Lang to Kit Langton. Crested B to Crested Butte. wintertech forum.com to wintertechforum.com.
- Scola, ScolaJS, and scholar to Scala, ScalaJS, and Scala land. Pure Script to PureScript. Zo and zo to ZIO. ZIO Prelude kept as the library name.
- deepseeks and deepse to DeepSeeks, Kit's own term for the agents he used. open code to OpenCode. intelligj to IntelliJ. codeex to Codex. GPT3 to GPT-3.
- metaroming to metaprogramming. aphine to affine. heat allocated to heap-allocated. strct, strcts, and strruct to struct and structs.
- LL L LVM and LVM to LLVM. Croninburgian to Cronenbergian. stranges and strangens budget to strangeness budget.
- Renar and Runar to Rúnar. pars don't validate to Parse, Don't Validate. Lexi and Hickey left as spoken.
- emails to evals, where the context is model evaluation. crucible to Crucible.
- septifunter and octafuner to septuple functor and octuple functor. terren towels to Terence Taos.
- "Flavio Kio" to "Flavio, Kyo", and "Kio" to "Kyo" elsewhere. Kio like to Kyo-like. Michael Arnaldi left as spoken.
- paro frontier to Pareto frontier. blood rip crap to Blood ripgrep. Rust rune library to Rust Rune library. micro pie to micro Pi.
- engine X to nginx. easy eraser and Easy Racer to EasyRacer, James Ward's structured concurrency comparison.
- hyo to Hylo. h y l to H-Y-L-O, the spelling spoken aloud. rock does to Roc does. zig model to Zig model.
- Nicholas Matis to Niko Matsakis. Kit says himself that the name is probably a corruption, and Niko Matsakis is the core Rust author known for this work.
- Rox DB to RocksDB. let mute to let mut, and remove the mute to remove the mut.
- vonoyman to von Neumann. Cloudflare Wom and Wom to Wasm. NBbody and inbody to n-body. CHBT to ChatGPT.
- dessing, dshugar, and dshugars to desugaring, desugar, and desugars. simver and Simber to semver. 0023 to 0.0.23.
- DAX head to Dax head, for Dax Raad of OpenCode. hasll to Haskell. flat mapap and flatmap to flatMap. your ID to your IDE.
- John de Go to John De Goes. funers, funer, and funtors to functors and functor. AIS to AIs. wythe to writhe.
- called aver to called Aver. slack to Slack. tui to TUI. compileness to completeness.
- Smaller spelling fixes: sideffecting to side-effecting, lexography to lexicography, etmology to etymology, heristic to heuristic, nicities to niceties, combinatoric to combinatorial, hacker news to Hacker News, amperand and amperands to ampersand and ampersands.
- Lowercase blood, unison, rust, scala, and effect were capitalized when they name the language, library, or project.

Left as spoken, because the intended word is not certain:

- "Form of agents" (5:00), "Total token panel" (5:17), "twin Tim Sweeney" and "partly because of twins" (25:52), "pole attention between the two poles" (27:15), "Van curse you van" (1:09:41), "There's the brains. How are the brains?" (1:07:16), "what are they doing in car" (32:53), and "Swift this like" (58:28).
- "Van curse you van" may be "von, curse you, von", but that is not certain.

### Other notes

- The walk-on music from about 1:41 to 2:02 is marked as music. The caption lyrics are garbled and are quoted as the captions rendered them.
- YouTube's captions replace some profanity with a blank marker. Those places are shown as [censored] rather than guessed.
- At 18:45 the captions repeat "me" dozens of times. The repeats were collapsed.
- No official YouTube chapters exist for this video, so the chapter headings were added by topic.
