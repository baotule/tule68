makeLesson("S179", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "up"
      ],
      [
        "clear"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -145,
        50
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        145,
        50
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "x",
            [
              "mx"
            ]
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "x",
            [
              "mx"
            ]
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "go",
        [
          "ofX",
          "x position",
          "Mốc phải"
        ],
        50
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "ofX",
          "x position",
          "Mốc trái"
        ],
        50
      ],
      [
        "up"
      ],
      [
        "set",
        "Bước",
        [
          "/",
          [
            "-",
            [
              "ofX",
              "x position",
              "Mốc phải"
            ],
            [
              "ofX",
              "x position",
              "Mốc trái"
            ]
          ],
          4
        ]
      ],
      [
        "dx",
        [
          "/",
          [
            "var",
            "Bước"
          ],
          2
        ]
      ],
      [
        "repeat",
        4,
        [
          [
            "penHue",
            "color",
            50
          ],
          [
            "dir",
            150
          ],
          [
            "down"
          ],
          [
            "repeat",
            3,
            [
              [
                "move",
                20
              ],
              [
                "turn",
                120
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "dx",
            [
              "var",
              "Bước"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bước"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        7
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bước",
        [
          "/",
          [
            "-",
            [
              "ofX",
              "x position",
              "Mốc phải"
            ],
            [
              "ofX",
              "x position",
              "Mốc trái"
            ]
          ],
          5
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "other": -100,
    "thirdX": 145,
    "Bước": 61.25,
    "lines": 13,
    "penLength": 485
  },
  "hint": "Thêm cờ:Thử năm cờ và chia khoảng cách cho 5.",
  "positions": [
    [
      0,
      -100
    ],
    [
      -145,
      50
    ],
    [
      145,
      50
    ]
  ],
  "upright": false,
  "sizes": [
    10,
    70,
    70
  ],
  "layers": [
    1,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Mốc trái bên trái và Mốc phải bên phải theo chiều ngang, chọn đầu trái ở bên trái và đầu phải bên phải, kéo khoảng cách đủ cho cờ. Bút vẽ dây nối hai đầu, rồi treo 4 tam giác cạnh ngang 20, ở giữa 4 phần đều nhau; hai màu đối lập xen kẽ. Cờ xanh xóa dây và đặt lại hai đầu.",
    "call": "Cờ đầu và cuối cách mép bằng nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "drag": [
              [
                -145,
                50
              ],
              [
                -120,
                50
              ],
              [
                -100,
                50
              ]
            ],
            "startActor": 1
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "other": -100,
          "thirdX": 145,
          "Bước": 61.25,
          "lines": 13,
          "penLength": 485
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "drag": [
              [
                145,
                50
              ],
              [
                165,
                50
              ],
              [
                185,
                50
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "other": -145,
          "thirdX": 185,
          "Bước": 82.5,
          "lines": 13
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "drag": [
              [
                -145,
                50
              ],
              [
                -170,
                50
              ],
              [
                -190,
                50
              ]
            ],
            "startActor": 1
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "other": -190,
          "thirdX": 145,
          "Bước": 83.75,
          "lines": 13
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
