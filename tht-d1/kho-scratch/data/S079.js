makeLesson("S079", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Đeo",
        0
      ],
      [
        "go",
        0,
        -110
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
            "goMouse",
            "_mouse_"
          ]
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "distance",
            "Thỏ"
          ],
          35
        ],
        [
          [
            "set",
            "Đeo",
            1
          ],
          [
            "go",
            -105,
            0
          ]
        ],
        [
          [
            "set",
            "Đeo",
            0
          ],
          [
            "go",
            0,
            -110
          ]
        ]
      ],
      [
        "send",
        "Vai"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vai"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đeo"
          ],
          1
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Gừ, ta là Cáo!"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ],
          [
            "say",
            "Mình là Thỏ."
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        "Nhìn mặt nạ để đoán vai."
      ]
    ]
  ],
  "vars": [
    "Đeo"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "distance",
          "Thỏ"
        ],
        35
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đeo": 1,
    "wear": 2,
    "thirdX": -105,
    "thirdY": 0,
    "say": "Gừ, ta là Cáo!"
  },
  "hint": "Vùng chạm:Đổi ngưỡng 35 thành 20 rồi thử gần/xa.",
  "positions": [
    [
      -105,
      0
    ],
    [
      155,
      -40
    ],
    [
      0,
      -110
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    28,
    65
  ],
  "layers": [
    2,
    1,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo mặt nạ vào gần tâm Thỏ trong 35 bước: Thỏ đổi trang phục, nói như vai Cáo. Kéo mặt nạ ra xa thì Thỏ trở lại và nói lời thật. Không dùng âm thanh; lời thoại và dáng giúp nhận biết vai.",
    "call": "Tháo mặt nạ để lộ vai thật",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -110
              ],
              [
                -45,
                -55
              ],
              [
                -105,
                0
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đeo": 1,
          "wear": 2,
          "thirdX": -105,
          "thirdY": 0,
          "say": "Gừ, ta là Cáo!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -110
              ],
              [
                40,
                -70
              ],
              [
                100,
                0
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đeo": 0,
          "wear": 1,
          "thirdX": 0,
          "thirdY": -110,
          "say": "Mình là Thỏ."
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -110
              ],
              [
                -45,
                -55
              ],
              [
                -105,
                0
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                -105,
                0
              ],
              [
                -25,
                -60
              ],
              [
                0,
                -110
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đeo": 0,
          "wear": 1,
          "thirdX": 0,
          "thirdY": -110
        }
      }
    ]
  }
});
