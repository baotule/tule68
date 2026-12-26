makeLesson("S268", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Dừng",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        10,
        "Dãy"
      ],
      [
        "push",
        70,
        "Dãy"
      ],
      [
        "push",
        -20,
        "Dãy"
      ],
      [
        "say",
        "Bật đỏ"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Khóa"
          ],
          0
        ],
        [
          [
            "set",
            "Khóa",
            1
          ],
          [
            "send",
            "So"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "So"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        3,
        [
          [
            "set",
            "Vị",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Vị"
              ],
              40
            ],
            [
              [
                "add",
                "Dừng",
                1
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "send",
        "Đỏ"
      ]
    ],
    [
      1,
      [
        "receive",
        "Đỏ"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        [
          "join",
          "Dừng ",
          [
            "var",
            "Dừng"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Dừng",
    "i",
    "Vị"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Vị"
  ],
  "bugs": [
    {
      "path": [
        2,
        3,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Vị"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Dừng": 2,
    "Khóa": 1,
    "list": "10,70,-20",
    "say": "Dừng 2",
    "x": -90,
    "startX": -90
  },
  "hint": "Vạch lùi về 0:Đổi mốc 40 thành 0.",
  "positions": [
    [
      -90,
      0
    ],
    [
      -150,
      -105
    ],
    [
      40,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "click",
    "target": 0,
    "taps": 2,
    "guide": "Bấm Xe nhỏ khi đèn đỏ. Xe có tâm nhỏ hơn 40 đang trước vạch thì được đếm là dừng. Xe đã qua vạch không cộng. Đèn đọc số xe dừng.",
    "call": "Đếm xe dừng đúng bên",
    "alt": 4
  }
});
