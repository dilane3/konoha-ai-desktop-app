/* eslint-disable @typescript-eslint/explicit-function-return-type */
import {
  BetweenHorizonalEnd,
  Sparkles,
  Contact,
  SquareKanban,
  FileText,
  ImagePlus,
  Send
} from 'lucide-react'
import { useRef, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import AppLogo from './components/atoms/app-logo'
import { Button } from './components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './components/ui/select'
import { Card } from './components/ui/card'
import avatar from '@renderer/assets/3.jpeg'

function Chatbot1() {
  const ref = useRef<HTMLDivElement>(null)

  const [messages, setMessages] = useState<{ id: number; message: string; type: 'user' | 'ai' }[]>(
    []
  )
  const [message, setMessage] = useState('')

  const handleAddMessage = () => {
    if (!ref.current) return

    if (message !== '') {
      const messageObj = {
        id: Date.now(),
        message,
        type: 'user' as 'user' | 'ai'
      }

      setMessages((prev) => [...prev, messageObj])

      ref.current.innerHTML = ''
    }
  }

  return (
    <section className="dark w-screen h-screen flex p-2 gap-2 bg-background dark:bg-[#1b1a1a] overflow-hidden font-raleway">
      <aside className="w-[268px] h-full shrink-0 px-2 flex flex-col">
        <div className="border-bm border-b-border py-2 flex items-center justify-between mt-2">
          <AppLogo size="sm" />
        </div>

        <ul className="mt-6 w-full flex flex-col gap-1">
          <li className="text-foreground/70 px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg cursor-pointer">
            Write Docs
          </li>
          <li className="text-foreground/70 px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg cursor-pointer">
            Create a game with pygame
          </li>
          <li className="text-foreground/70 px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg cursor-pointer">
            Generate images
          </li>
          <li className="text-foreground/70 px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg cursor-pointer">
            How to apply to ViteConf ?
          </li>
          <li className="text-foreground/70 px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg cursor-pointer">
            Implement a RAG with LangChain
          </li>
          <li className="text-foreground/70 px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg cursor-pointer">
            Exploring DeepSeek
          </li>
          <li className="text-foreground/70 px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg cursor-pointer">
            Veo3 vs Sora
          </li>
          <li className="text-foreground/70 bg-muted px-4 py-2 text-sm hover:bg-muted transition-all rounded-lg">
            Rasengan.js better than Next.js ?
          </li>
        </ul>

        <div className="mt-auto">
          <div
            className={twMerge(
              'w-full flex items-center h-12 gap-2 hover:bg-muted rounded-md px-2 py-1 cursor-pointer transition-all duration-300'
            )}
          >
            <div className="size-[30px]">
              <img
                src={avatar}
                alt="avatar"
                className="size-[30px] aspect-square rounded-full"
                width={30}
                height={30}
              />
            </div>

            {/* eslint-disable-next-line no-constant-binary-expression */}
            {true && (
              <div className="flex flex-col items-start">
                <span className="text-foreground text-sm break-keep text-nowrap">
                  Dilane Kombou
                </span>
                <span className="text-foreground text-[12px] break-keep text-nowrap">
                  @dilane_3
                </span>
              </div>
            )}
          </div>
        </div>
      </aside>
      <div className="w-full border rounded-2xl p-2 pt-0 bg-background dark:bg-[#141414]">
        <header className="h-[70px] flex items-center justify-between px-2">
          <div>
            <div className="text-foreground/60">
              <Button
                variant={'outline'}
                size={'icon'}
                // onClick={() => setExpanded((prev) => !prev)}
                className="size-8 bg-transparent"
              >
                <BetweenHorizonalEnd />
              </Button>
            </div>
          </div>
          <div className="flex gap-2">
            <Select>
              <SelectTrigger className="rounded-xl w-[120px] gap-3 font-medium text-foreground">
                <SelectValue placeholder="Choose a model" className="gap-3"></SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gemini">Gemini</SelectItem>
                <SelectItem value="gpt">GPT 4</SelectItem>
                <SelectItem value="claude">Claude 4</SelectItem>
              </SelectContent>
            </Select>

            <Button className="rounded-xl">
              <Sparkles size={18} />
              <span>New Chat</span>
            </Button>
          </div>
        </header>

        <main className="relative h-(--main-height) w-full bg-[#efefef] dark:bg-[#212121] rounded-xl flex flex-col overflow-hidden">
          <div className="h-full w-full overflow-y-auto overflow-x-hidden pb-[300px] px-8">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center mx-auto mt-20">
                <Button
                  variant={'outline'}
                  size={'icon'}
                  // onClick={() => setExpanded((prev) => !prev)}
                  className="size-20 bg-transparent rounded-full"
                >
                  <AppLogo minimal />
                </Button>

                <div className="mt-6 text-center">
                  <p className="text-lg text-foreground/60">Hi, there 👋🏼</p>
                  <h2 className="text-4xl font-medium text-foreground">How can we help?</h2>
                </div>

                <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  <Card className="w-[300px] p-4 dark:bg-[#303030]">
                    <Button
                      variant={'outline'}
                      size={'icon'}
                      // onClick={() => setExpanded((prev) => !prev)}
                      className="size-8 bg-[#3E84DE]/10 dark:border-[#3E84DE]/40"
                    >
                      <Contact className="text-[#3E84DE]" />
                    </Button>
                    <p className="text-foreground/80 font-medium mt-4">
                      Help me to create a personal branding and web page
                    </p>
                  </Card>
                  <Card className="w-[300px] p-4 dark:bg-[#303030]">
                    <Button
                      variant={'outline'}
                      size={'icon'}
                      // onClick={() => setExpanded((prev) => !prev)}
                      className="size-8 bg-[#EA428F]/10 dark:border-[#EA428F]/40"
                    >
                      <SquareKanban className="text-[#EA428F]" />
                    </Button>
                    <p className="text-foreground/80 font-medium mt-4">
                      Write a report based on my website data
                    </p>
                  </Card>
                  <Card className="w-[300px] p-4 dark:bg-[#303030]">
                    <Button
                      variant={'outline'}
                      size={'icon'}
                      // onClick={() => setExpanded((prev) => !prev)}
                      className="size-8 bg-[#FA9E51]/10 dark:border-[#FA9E51]/40"
                    >
                      <FileText className="text-[#FA9E51]" />
                    </Button>
                    <p className="text-foreground/80 font-medium mt-4">
                      Write a tailored, engaging content, with a focus quality
                    </p>
                  </Card>
                </div>
              </div>
            ) : (
              <div className="max-w-[800px] mx-auto min-h-[400px] mt-20 flex flex-col grow-0 gap-16">
                {/* {messages.map((message) => (
									<article className='rounded-2xl min-w-[100px] max-w-[500px] px-4 py-2 bg-muted dark:bg-primary ml-auto text-foreground/80 dark:text-primary-foreground'>
										{message.message}
									</article>
								))} */}
                <article className="rounded-2xl min-w-[100px] max-w-[500px] px-4 py-2 bg-background dark:bg-primary ml-auto text-foreground/80 dark:text-primary-foreground text-sm">
                  Rasengan.js better than Next.js ?
                </article>

                <article className="rounded-2xl w-full text-foreground">
                  {/* <Markdown content={markdownContent} className="p-0 m-0" /> */}
                </article>
              </div>
            )}
          </div>

          <div className="absolute bottom-0 inset-x-0 flex flex-col items-center gap-4 p-8 backdrop-blur-3xl bg-[#efefef]/40 dark:bg-[#212121]/40 z-20">
            <div className="w-full">
              <div className="relative rounded-2xl border max-w-[800px] w-full h-auto bg-background dark:bg-[#303030] mx-auto">
                <div
                  ref={ref}
                  contentEditable
                  data-placeholder="What's in your mind ?"
                  className="w-full min-h-[55px] max-h-[200px] h-auto empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground empty:before:absolute empty:before:pointer-events-none empty:before:inset-4 outline-0 text-foreground py-4 px-4 pb-4 overflow-auto rounded-2xl"
                  onInput={(e) => setMessage(e.currentTarget.textContent ?? '')}
                ></div>
                <div className="flex items-center justify-between p-2">
                  <div className="p-2 py-3 absolutef left-2 bottom-2 text-muted-foreground">
                    <ImagePlus size={20} />
                  </div>

                  <Button
                    className="absolutef right-2 bottom-2 rounded-xl"
                    onClick={handleAddMessage}
                  >
                    <Send size={18} />
                    <span>Send</span>
                  </Button>
                </div>
              </div>
            </div>
            <div className="text-sm flex flex-col items-center lg:flex-row gap-2">
              <span className="text-muted-foreground">
                Konoha AI may display inaccurate info, so please double check the response.
              </span>
              <span className="font-bold underline cursor-pointer text-foreground">
                Your Privacy & Konoha AI
              </span>
            </div>
          </div>
        </main>
      </div>
    </section>
  )
}

function App(): React.JSX.Element {
  return (
    <>
      <Chatbot1 />
    </>
  )
}

export default App
